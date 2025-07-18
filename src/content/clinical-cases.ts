
export interface CaseQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface ClinicalCase {
  id: string;
  caseTitle: string;
  clinicalHistory: string;
  hemogramResults: {
    parameter: string;
    value: string;
    ref: string;
    status: string;
  }[];
  diagnosticInterpretation: string;
  questions: CaseQuestion[];
}

export const clinicalCasesData: ClinicalCase[] = [
  {
    id: 'case-01',
    caseTitle: 'Anemia Ferropénica',
    clinicalHistory: 'Mujer de 28 años consulta por fatiga progresiva, palidez y disnea de esfuerzo en los últimos 3 meses. Refiere menstruaciones muy abundantes (menorragia). No hay antecedentes de sangrado gastrointestinal ni otras enfermedades crónicas. Al examen físico, se observa palidez de piel y mucosas.',
    hemogramResults: [
      { parameter: 'Glóbulos Rojos (RBC)', value: '3.5 x10¹²/L', ref: '4.1-5.1', status: 'Bajo' },
      { parameter: 'Hemoglobina (HGB)', value: '8.2 g/dL', ref: '12.0-15.0', status: 'Bajo' },
      { parameter: 'Hematocrito (HCT)', value: '26 %', ref: '36-46', status: 'Bajo' },
      { parameter: 'VCM', value: '74.3 fL', ref: '82-96', status: 'Bajo' },
      { parameter: 'HCM', value: '23.4 pg', ref: '28-33', status: 'Bajo' },
      { parameter: 'CHCM', value: '31.5 g/dL', ref: '32-36', status: 'Bajo' },
      { parameter: 'RDW', value: '17.8 %', ref: '12-14', status: 'Alto' },
      { parameter: 'Leucocitos (WBC)', value: '6.8 x10⁹/L', ref: '4.4-11.3', status: 'Normal' },
      { parameter: 'Plaquetas (PLT)', value: '480 x10⁹/L', ref: '150-400', status: 'Alto' },
    ],
    diagnosticInterpretation: 'Los resultados muestran una anemia microcítica (VCM bajo) e hipocrómica (HCM y CHCM bajos), con anisocitosis marcada (RDW alto). Este patrón es altamente sugestivo de anemia por deficiencia de hierro. La trombocitosis reactiva es un hallazgo común en la anemia ferropénica. La historia clínica de menorragia apoya la causa de la deficiencia de hierro. Se recomienda solicitar un perfil de hierro (ferritina, hierro sérico, TIBC) para confirmar el diagnóstico.',
    questions: [
      {
        id: 'case-01-q1',
        question: '¿Qué hallazgo en el hemograma es el más indicativo de anisocitosis en este caso?',
        options: ['VCM bajo', 'HCM bajo', 'RDW alto', 'Plaquetas altas'],
        correctAnswer: 'RDW alto',
        explanation: 'El RDW (Red Cell Distribution Width) o ADE (Amplitud de Distribución Eritrocitaria) mide la variación en el tamaño de los glóbulos rojos. Un RDW alto, como el 17.8% de este caso, indica anisocitosis (heterogeneidad de tamaños).'
      },
      {
        id: 'case-01-q2',
        question: 'La trombocitosis (plaquetas altas) en este paciente es probablemente:',
        options: ['Un error de laboratorio', 'Reactiva a la deficiencia de hierro', 'Indicativa de una neoplasia mieloproliferativa', 'Causada por la menorragia'],
        correctAnswer: 'Reactiva a la deficiencia de hierro',
        explanation: 'La trombocitosis reactiva o secundaria es un hallazgo frecuente en la anemia por deficiencia de hierro. Se cree que las citoquinas que estimulan la eritropoyesis también pueden estimular la producción de plaquetas.'
      },
      {
        id: 'case-01-q3',
        question: 'Si se realizara un frotis de sangre periférica, ¿qué morfología eritrocitaria se esperaría encontrar predominantemente?',
        options: ['Macrocitos ovalados', 'Esferocitos', 'Microcitos e hipocromía', 'Dacriocitos (células en lágrima)'],
        correctAnswer: 'Microcitos e hipocromía',
        explanation: 'Los índices (VCM y HCM bajos) predicen la morfología. Se esperarían glóbulos rojos pequeños (microcitos) y con un centro pálido más grande de lo normal (hipocromía).'
      },
      {
        id: 'case-01-q4',
        question: 'Para confirmar el diagnóstico de deficiencia de hierro, ¿qué prueba de laboratorio sería la más específica y sensible?',
        options: ['Niveles de Vitamina B12', 'Electroforesis de hemoglobina', 'Niveles de ferritina sérica', 'Recuento de reticulocitos'],
        correctAnswer: 'Niveles de ferritina sérica',
        explanation: 'La ferritina es la proteína de almacenamiento de hierro. Un nivel bajo de ferritina sérica es el indicador más específico de depósitos de hierro agotados en el cuerpo.'
      },
      {
        id: 'case-01-q5',
        question: '¿Cuál de los siguientes índices eritrocitarios se usa para clasificar la anemia como microcítica, normocítica o macrocítica?',
        options: ['HCM', 'VCM', 'CHCM', 'RDW'],
        correctAnswer: 'VCM',
        explanation: 'El Volumen Corpuscular Medio (VCM) mide el tamaño promedio de los glóbulos rojos y es el principal parámetro para la clasificación inicial de las anemias según el tamaño celular.'
      },
      {
        id: 'case-01-q6',
        question: '¿Por qué la CHCM está en el límite bajo o disminuida en este caso?',
        options: ['Porque los glóbulos rojos son demasiado grandes', 'Porque hay un error en la medición del hematocrito', 'Porque la cantidad de hemoglobina es baja en relación al tamaño del eritrocito', 'Porque las plaquetas interfieren en la medición'],
        correctAnswer: 'Porque la cantidad de hemoglobina es baja en relación al tamaño del eritrocito',
        explanation: 'La Concentración de Hemoglobina Corpuscular Media (CHCM) refleja la "densidad" de hemoglobina. En la ferropenia, la síntesis de hemoglobina está afectada, resultando en glóbulos rojos "pálidos" o hipocrómicos.'
      },
      {
        id: 'case-01-q7',
        question: 'Si esta paciente iniciara tratamiento con hierro oral, ¿qué cambio se esperaría ver primero en su hemograma?',
        options: ['Normalización inmediata de la hemoglobina', 'Aumento en el recuento de reticulocitos', 'Disminución del RDW', 'Normalización del VCM'],
        correctAnswer: 'Aumento en el recuento de reticulocitos',
        explanation: 'La primera respuesta de la médula ósea al tratamiento con hierro es un aumento en la producción de nuevos glóbulos rojos, lo que se refleja como un pico de reticulocitos entre 7 y 10 días después de iniciar la terapia.'
      },
      {
        id: 'case-01-q8',
        question: 'La causa más probable de la deficiencia de hierro en esta paciente, según su historia clínica, es:',
        options: ['Dieta pobre en hierro', 'Malabsorción intestinal', 'Pérdida crónica de sangre por menorragia', 'Embarazo reciente'],
        correctAnswer: 'Pérdida crónica de sangre por menorragia',
        explanation: 'La historia de menstruaciones abundantes (menorragia) es una causa común y directa de pérdida crónica de hierro en mujeres en edad fértil.'
      },
      {
        id: 'case-01-q9',
        question: '¿Cuál de las siguientes condiciones es un diagnóstico diferencial importante para la anemia microcítica?',
        options: ['Anemia por enfermedad crónica', 'Anemia aplásica', 'Rasgo talasémico', 'Anemia hemolítica autoinmune'],
        correctAnswer: 'Rasgo talasémico',
        explanation: 'El rasgo talasémico también causa anemia microcítica. Sin embargo, a diferencia de la ferropenia, suele cursar con un RDW normal y un recuento de glóbulos rojos normal o incluso elevado.'
      },
      {
        id: 'case-01-q10',
        question: '¿Por qué el recuento de leucocitos es normal en este caso?',
        options: ['Porque la deficiencia de hierro solo afecta a los glóbulos rojos', 'Porque el paciente tiene una infección oculta', 'Es un hallazgo atípico, deberían estar bajos', 'Porque la paciente está tomando medicamentos'],
        correctAnswer: 'Porque la deficiencia de hierro solo afecta a los glóbulos rojos',
        explanation: 'La deficiencia de hierro afecta primariamente la eritropoyesis (producción de glóbulos rojos) y la trombopoyesis (producción de plaquetas, a menudo causando trombocitosis reactiva). La producción de leucocitos no se ve afectada directamente.'
      }
    ]
  },
  {
    id: 'case-02',
    caseTitle: 'Anemia Megaloblástica',
    clinicalHistory: 'Hombre de 65 años, vegetariano estricto desde hace 20 años, presenta parestesias (hormigueo) en manos y pies, dificultad para caminar y pérdida de memoria reciente. Además, refiere lengua dolorosa y lisa (glositis) y fatiga. Al examen neurológico, se detecta disminución de la sensibilidad vibratoria y propioceptiva en extremidades inferiores.',
    hemogramResults: [
      { parameter: 'Glóbulos Rojos (RBC)', value: '2.1 x10¹²/L', ref: '4.5-5.9', status: 'Bajo' },
      { parameter: 'Hemoglobina (HGB)', value: '8.9 g/dL', ref: '13.0-17.5', status: 'Bajo' },
      { parameter: 'Hematocrito (HCT)', value: '28 %', ref: '40-50', status: 'Bajo' },
      { parameter: 'VCM', value: '133.3 fL', ref: '82-96', status: 'Muy Alto' },
      { parameter: 'HCM', value: '42.4 pg', ref: '28-33', status: 'Alto' },
      { parameter: 'CHCM', value: '31.8 g/dL', ref: '32-36', status: 'Normal' },
      { parameter: 'RDW', value: '19.5 %', ref: '12-14', status: 'Alto' },
      { parameter: 'Leucocitos (WBC)', value: '3.2 x10⁹/L', ref: '4.4-11.3', status: 'Bajo' },
      { parameter: 'Plaquetas (PLT)', value: '95 x10⁹/L', ref: '150-400', status: 'Bajo' },
    ],
    diagnosticInterpretation: 'El hemograma revela una pancitopenia leve (bajos eritrocitos, leucocitos y plaquetas) con una anemia macrocítica severa (VCM muy elevado). La presencia de macro-ovalocitos y neutrófilos hipersegmentados (no mostrado en tabla pero esperado en frotis) es característica de anemia megaloblástica. La combinación de anemia macrocítica y síntomas neurológicos en un paciente vegetariano estricto es altamente indicativa de deficiencia de Vitamina B12. Se deben medir los niveles de Vitamina B12 y folato sérico.',
    questions: [
      {
        id: 'case-02-q1',
        question: '¿Qué hallazgo del hemograma define este cuadro como una anemia macrocítica?',
        options: ['La pancitopenia', 'El VCM de 133.3 fL', 'El RDW alto', 'La hemoglobina baja'],
        correctAnswer: 'El VCM de 133.3 fL',
        explanation: 'El VCM (Volumen Corpuscular Medio) mide el tamaño promedio de los glóbulos rojos. Un valor por encima del rango de referencia (generalmente >100 fL) define la macrocitosis, y en este caso, el valor es marcadamente elevado.'
      },
      {
        id: 'case-02-q2',
        question: 'La presencia de leucopenia y trombocitopenia junto con la anemia se conoce como:',
        options: ['Anemia aplásica', 'Reacción leucemoide', 'Pancitopenia', 'Hemólisis'],
        correctAnswer: 'Pancitopenia',
        explanation: 'Pancitopenia es el término médico para la reducción de las tres series celulares sanguíneas: glóbulos rojos (anemia), glóbulos blancos (leucopenia) y plaquetas (trombocitopenia).'
      },
      {
        id: 'case-02-q3',
        question: 'En un frotis de sangre periférica, ¿qué hallazgo morfológico en los neutrófilos sería altamente sugestivo de este diagnóstico?',
        options: ['Granulaciones tóxicas', 'Cuerpos de Döhle', 'Neutrófilos hiposegmentados (Pelger-Huët)', 'Neutrófilos hipersegmentados'],
        correctAnswer: 'Neutrófilos hipersegmentados',
        explanation: 'La presencia de neutrófilos con 6 o más lóbulos nucleares (hipersegmentación) es un signo clásico de la anemia megaloblástica, debido al defecto en la síntesis de ADN que afecta a todas las líneas celulares.'
      },
      {
        id: 'case-02-q4',
        question: 'La historia del paciente (vegetariano estricto) sugiere una deficiencia de:',
        options: ['Hierro', 'Vitamina B12 (Cobalamina)', 'Vitamina C', 'Cobre'],
        correctAnswer: 'Vitamina B12 (Cobalamina)',
        explanation: 'La Vitamina B12 se encuentra casi exclusivamente en productos de origen animal. Los vegetarianos estrictos que no toman suplementos tienen un alto riesgo de desarrollar deficiencia de B12 a largo plazo.'
      },
      {
        id: 'case-02-q5',
        question: 'Los síntomas neurológicos del paciente (parestesias, dificultad para caminar) se asocian a la deficiencia de:',
        options: ['Folato', 'Hierro', 'Vitamina B12', 'Vitamina K'],
        correctAnswer: 'Vitamina B12',
        explanation: 'La deficiencia de Vitamina B12, a diferencia de la de folato, puede causar una desmielinización de los cordones posteriores y laterales de la médula espinal, llevando a síntomas neurológicos potencialmente irreversibles.'
      },
      {
        id: 'case-02-q6',
        question: '¿Por qué el RDW está elevado en este caso?',
        options: ['Porque todos los glóbulos rojos son grandes uniformemente', 'Indica una gran variación en el tamaño de los eritrocitos (anisocitosis)', 'Es un error del analizador debido a los macrocitos', 'Porque hay fragmentos de eritrocitos'],
        correctAnswer: 'Indica una gran variación en el tamaño de los eritrocitos (anisocitosis)',
        explanation: 'En la anemia megaloblástica, la eritropoyesis es ineficaz y desordenada, produciendo glóbulos rojos de tamaños muy variables, desde normocitos hasta macro-ovalocitos muy grandes, lo que resulta en un RDW elevado.'
      },
      {
        id: 'case-02-q7',
        question: '¿Qué es la "eritropoyesis ineficaz" que caracteriza a esta anemia?',
        options: ['Producción aumentada de reticulocitos', 'Destrucción de precursores eritroides dentro de la médula ósea', 'Falta de respuesta a la eritropoyetina', 'Producción de eritrocitos sin hemoglobina'],
        correctAnswer: 'Destrucción de precursores eritroides dentro de la médula ósea',
        explanation: 'Debido al defecto en la síntesis de ADN, muchos precursores de glóbulos rojos (eritroblastos) mueren en la médula ósea antes de madurar (apoptosis). Esto lleva a una médula hipercelular pero una anemia en sangre periférica.'
      },
      {
        id: 'case-02-q8',
        question: '¿Cómo estaría el recuento de reticulocitos en este paciente?',
        options: ['Muy alto', 'Normal o bajo', 'Variable', 'No se puede medir'],
        correctAnswer: 'Normal o bajo',
        explanation: 'A pesar de la anemia severa, la producción efectiva de glóbulos rojos está disminuida debido a la eritropoyesis ineficaz. Por lo tanto, la médula no puede montar una respuesta reticulocitaria adecuada, y el recuento de reticulocitos es inapropiadamente bajo.'
      },
      {
        id: 'case-02-q9',
        question: 'La CHCM (Concentración de Hemoglobina Corpuscular Media) es normal porque:',
        options: ['Hay un problema en la síntesis de hemoglobina', 'Los eritrocitos son pequeños', 'La cantidad de hemoglobina aumenta proporcionalmente con el gran tamaño del eritrocito', 'La CHCM siempre es normal en las anemias'],
        correctAnswer: 'La cantidad de hemoglobina aumenta proporcionalmente con el gran tamaño del eritrocito',
        explanation: 'Aunque cada glóbulo rojo contiene más hemoglobina (HCM alta), su volumen (VCM alto) también ha aumentado. La concentración (cantidad/volumen) permanece normal. No hay un defecto en la síntesis de hemoglobina, sino en la maduración celular.'
      },
      {
        id: 'case-02-q10',
        question: 'El término "megaloblástico" se refiere a:',
        options: ['La apariencia de los linfocitos', 'La apariencia de los precursores eritroides en la médula ósea', 'El tamaño de las plaquetas', 'El tamaño de los eritrocitos en sangre periférica'],
        correctAnswer: 'La apariencia de los precursores eritroides en la médula ósea',
        explanation: 'Estrictamente, "megaloblástico" describe los cambios morfológicos de los precursores en la médula ósea (megaloblastos), que muestran asincronía madurativa núcleo-citoplasma. La "macrocitosis" es el reflejo de esto en la sangre periférica.'
      }
    ]
  },
  {
    id: 'case-03',
    caseTitle: 'Infección Bacteriana Aguda',
    clinicalHistory: 'Hombre de 45 años se presenta en urgencias con fiebre de 39.5°C, tos productiva con esputo purulento y dolor en el hemitórax derecho desde hace 48 horas. La radiografía de tórax confirma una neumonía lobar derecha.',
    hemogramResults: [
      { parameter: 'Glóbulos Rojos (RBC)', value: '4.8 x10¹²/L', ref: '4.5-5.9', status: 'Normal' },
      { parameter: 'Hemoglobina (HGB)', value: '14.5 g/dL', ref: '13.0-17.5', status: 'Normal' },
      { parameter: 'Hematocrito (HCT)', value: '43 %', ref: '40-50', status: 'Normal' },
      { parameter: 'VCM', value: '89.6 fL', ref: '82-96', status: 'Normal' },
      { parameter: 'Leucocitos (WBC)', value: '22.5 x10⁹/L', ref: '4.4-11.3', status: 'Muy Alto' },
      { parameter: 'Neutrófilos %', value: '85 %', ref: '40-75', status: 'Alto' },
      { parameter: 'Linfocitos %', value: '10 %', ref: '20-45', status: 'Bajo' },
      { parameter: 'Monocitos %', value: '5 %', ref: '2-10', status: 'Normal' },
      { parameter: 'Plaquetas (PLT)', value: '350 x10⁹/L', ref: '150-400', status: 'Normal' },
    ],
    diagnosticInterpretation: 'El paciente presenta una leucocitosis marcada con neutrofilia absoluta predominante (22.500 * 0.85 = 19.125 neutrófilos/µL) y linfopenia relativa. Este patrón, conocido como "desviación a la izquierda", es la respuesta clásica a una infección bacteriana aguda. La serie roja y plaquetaria están normales. Los hallazgos del hemograma son consistentes con la neumonía bacteriana diagnosticada clínicamente. En el frotis se esperaría encontrar granulaciones tóxicas y vacuolización en los neutrófilos.',
    questions: [
      {
        id: 'case-03-q1',
        question: 'El término "desviación a la izquierda" se refiere a:',
        options: ['Un aumento de linfocitos', 'Un aumento de eosinófilos', 'La aparición de formas inmaduras de neutrófilos en sangre', 'La disminución de todos los leucocitos'],
        correctAnswer: 'La aparición de formas inmaduras de neutrófilos en sangre',
        explanation: 'La desviación a la izquierda indica una respuesta medular a una alta demanda de neutrófilos, liberando formas más inmaduras como baciliformes, metamielocitos o mielocitos a la circulación.'
      },
      {
        id: 'case-03-q2',
        question: '¿Cuál es el recuento absoluto de neutrófilos en este paciente (en células/µL)?',
        options: ['1912.5', '22500', '19125', '8500'],
        correctAnswer: '19125',
        explanation: 'El recuento absoluto se calcula multiplicando el porcentaje por el recuento total de leucocitos: (85 / 100) * 22,500/µL = 19,125/µL.'
      },
      {
        id: 'case-03-q3',
        question: 'El hallazgo de "granulaciones tóxicas" en el citoplasma de los neutrófilos en el frotis, ¿qué indica?',
        options: ['Que el neutrófilo está muriendo', 'Una maduración acelerada y producción de enzimas en respuesta a la infección', 'Una anomalía genética como la de Chédiak-Higashi', 'Que la muestra está mal teñida'],
        correctAnswer: 'Una maduración acelerada y producción de enzimas en respuesta a la infección',
        explanation: 'Las granulaciones tóxicas son gránulos primarios más grandes y oscuros que persisten en los neutrófilos maduros debido a una maduración acelerada en la médula ósea, una respuesta típica a una infección severa.'
      },
      {
        id: 'case-03-q4',
        question: 'La linfopenia (recuento bajo de linfocitos) en este contexto es probablemente:',
        options: ['Un signo de inmunodeficiencia viral crónica', 'Relativa, y también puede ser absoluta por redistribución de linfocitos a los tejidos', 'Un error del analizador', 'Indicativo de una leucemia linfoide'],
        correctAnswer: 'Relativa, y también puede ser absoluta por redistribución de linfocitos a los tejidos',
        explanation: 'El porcentaje de linfocitos (10%) es bajo (linfopenia relativa). Además, el estrés y la inflamación aguda pueden causar una redistribución de linfocitos desde la sangre hacia los tejidos linfoides y sitios de inflamación, causando una linfopenia absoluta transitoria.'
      },
      {
        id: 'case-03-q5',
        question: 'Si en el frotis se observaran Cuerpos de Döhle en los neutrófilos, esto apoyaría el diagnóstico de:',
        options: ['Reacción alérgica', 'Anemia megaloblástica', 'Infección/inflamación severa', 'Leucemia mieloide crónica'],
        correctAnswer: 'Infección/inflamación severa',
        explanation: 'Los Cuerpos de Döhle son inclusiones citoplasmáticas de color azul pálido que corresponden a restos de retículo endoplásmico rugoso. Son, junto a las granulaciones tóxicas y la vacuolización, parte de los "cambios tóxicos" de los neutrófilos en respuesta a una infección o inflamación severa.'
      },
      {
        id: 'case-03-q6',
        question: '¿Por qué la serie roja (RBC, HGB, HCT) es normal en esta fase aguda de la infección?',
        options: ['Porque las infecciones bacterianas nunca causan anemia', 'La anemia solo ocurre en infecciones virales', 'La anemia por enfermedad crónica tarda días o semanas en desarrollarse', 'La fiebre previene la anemia'],
        correctAnswer: 'La anemia por enfermedad crónica tarda días o semanas en desarrollarse',
        explanation: 'En infecciones agudas, la serie roja suele ser normal. Si la infección o inflamación se vuelve crónica, puede desarrollarse la llamada "anemia de la enfermedad crónica", pero este proceso no es inmediato.'
      },
      {
        id: 'case-03-q7',
        question: 'Una "reacción leucemoide" se diferencia de una leucemia crónica principalmente por:',
        options: ['El recuento de plaquetas', 'La presencia de esplenomegalia masiva', 'La ausencia de basofilia y del espectro completo de maduración mieloide', 'El nivel de hemoglobina'],
        correctAnswer: 'La ausencia de basofilia y del espectro completo de maduración mieloide',
        explanation: 'Una reacción leucemoide (leucocitosis reactiva severa >50,000) puede simular una leucemia. Sin embargo, a diferencia de la LMC, típicamente carece de basofilia, de la presencia de todo el espectro de precursores mieloides y, por supuesto, del marcador genético (BCR-ABL1).'
      },
      {
        id: 'case-03-q8',
        question: '¿Qué célula del sistema inmune es la principal responsable de la primera línea de defensa contra bacterias extracelulares como la que causa la neumonía?',
        options: ['Linfocito T', 'Célula NK', 'Neutrófilo', 'Basófilo'],
        correctAnswer: 'Neutrófilo',
        explanation: 'Los neutrófilos son fagocitos profesionales y la principal defensa del sistema inmune innato contra las infecciones bacterianas. Su rápido reclutamiento y capacidad de fagocitar y destruir bacterias son cruciales.'
      },
      {
        id: 'case-03-q9',
        question: '¿Qué resultado se esperaría para la Velocidad de Eritrosedimentación (VHS) en este paciente?',
        options: ['Disminuida', 'Normal', 'Aumentada', 'Inmedible'],
        correctAnswer: 'Aumentada',
        explanation: 'La infección aguda causa un aumento de proteínas de fase aguda en el plasma, como el fibrinógeno. Esto promueve la formación de rouleaux y acelera la sedimentación de los eritrocitos, resultando en una VHS elevada.'
      },
      {
        id: 'case-03-q10',
        question: 'Si el recuento de leucocitos fuera extremadamente bajo (leucopenia) en lugar de alto, ¿qué implicaría esto en un paciente con neumonía severa?',
        options: ['Un buen pronóstico', 'Un mal pronóstico, indicando una médula ósea abrumada o agotada', 'Que la infección es viral, no bacteriana', 'Que el paciente es alérgico al antibiótico'],
        correctAnswer: 'Un mal pronóstico, indicando una médula ósea abrumada o agotada',
        explanation: 'En el contexto de una infección bacteriana grave (sepsis), una leucopenia en lugar de la leucocitosis esperada es un signo de mal pronóstico. Sugiere que la médula ósea no puede mantener una respuesta adecuada y está siendo superada por la infección.'
      }
    ]
  },
  {
    id: 'case-04',
    caseTitle: 'Leucemia Mieloide Crónica (LMC)',
    clinicalHistory: 'Mujer de 52 años consulta por fatiga, sudoración nocturna y una sensación de "plenitud" en el abdomen superior desde hace varios meses. Ha notado una pérdida de peso de 8 kg en los últimos 6 meses. Al examen físico, se palpa una esplenomegalia masiva que sobrepasa la línea media.',
    hemogramResults: [
      { parameter: 'Glóbulos Rojos (RBC)', value: '3.9 x10¹²/L', ref: '4.1-5.1', status: 'Bajo' },
      { parameter: 'Hemoglobina (HGB)', value: '10.1 g/dL', ref: '12.0-15.0', status: 'Bajo' },
      { parameter: 'Hematocrito (HCT)', value: '31 %', ref: '36-46', status: 'Bajo' },
      { parameter: 'Leucocitos (WBC)', value: '155.0 x10⁹/L', ref: '4.4-11.3', status: 'Extremadamente Alto' },
      { parameter: 'Neutrófilos %', value: '70 %', ref: '40-75', status: 'Normal' },
      { parameter: 'Linfocitos %', value: '5 %', ref: '20-45', status: 'Bajo' },
      { parameter: 'Basófilos %', value: '8 %', ref: '0-2', status: 'Alto' },
      { parameter: 'Eosinófilos %', value: '7 %', ref: '1-6', status: 'Alto' },
      { parameter: 'Mielocitos %', value: '6 %', ref: '0', status: 'Anormal' },
      { parameter: 'Metamielocitos %', value: '4 %', ref: '0', status: 'Anormal' },
      { parameter: 'Plaquetas (PLT)', value: '650 x10⁹/L', ref: '150-400', status: 'Alto' },
    ],
    diagnosticInterpretation: 'El hemograma muestra una anemia normocítica, trombocitosis y una hiperleucocitosis severa. La fórmula diferencial revela neutrofilia con presencia de toda la gama de precursores mieloides (desviación a la izquierda hasta mielocitos), junto con basofilia y eosinofilia absolutas. La combinación de esplenomegalia, hiperleucocitosis con desviación a la izquierda y basofilia es el cuadro clásico de la Leucemia Mieloide Crónica (LMC) en fase crónica. El diagnóstico se confirma con la detección del cromosoma Filadelfia (t(9;22)) o el gen de fusión BCR-ABL1.',
    questions: [
        {
        id: 'case-04-q1',
        question: '¿Cuál de los siguientes hallazgos es el más característico y casi patognomónico de la LMC?',
        options: ['La anemia', 'La trombocitosis', 'La presencia de mielocitos', 'La basofilia absoluta'],
        correctAnswer: 'La basofilia absoluta',
        explanation: 'Aunque la hiperleucocitosis y la desviación a la izquierda son prominentes, la basofilia absoluta (un porcentaje de basófilos ≥ 20% o un recuento absoluto elevado) es un criterio diagnóstico mayor para la LMC y menos común en otras condiciones reactivas.'
      },
      {
        id: 'case-04-q2',
        question: 'La esplenomegalia (agrandamiento del bazo) en esta paciente se debe a:',
        options: ['Una infección viral concurrente', 'Acumulación de glóbulos rojos viejos', 'Hematopoyesis extramedular', 'Hipertensión portal'],
        correctAnswer: 'Hematopoyesis extramedular',
        explanation: 'En la LMC, la médula ósea está tan llena de células leucémicas que la hematopoyesis se reanuda en sitios fetales como el bazo y el hígado, causando su agrandamiento masivo.'
      },
      {
        id: 'case-04-q3',
        question: '¿Cuál es la anomalía genética subyacente que causa la LMC?',
        options: ['Trisomía 21', 'Deleción del cromosoma 5', 'Translocación t(9;22), gen de fusión BCR-ABL1', 'Mutación en JAK2'],
        correctAnswer: 'Translocación t(9;22), gen de fusión BCR-ABL1',
        explanation: 'La LMC es causada por la translocación recíproca entre los cromosomas 9 y 22, que crea el "cromosoma Filadelfia" y el gen de fusión BCR-ABL1. Este gen codifica una proteína tirosina quinasa constitutivamente activa que impulsa la proliferación celular descontrolada.'
      },
      {
        id: 'case-04-q4',
        question: 'La presencia de todo el espectro de maduración de granulocitos (desde mielocitos hasta neutrófilos segmentados) en sangre periférica es típico de:',
        options: ['Leucemia Mieloide Aguda (LMA)', 'Leucemia Mieloide Crónica (LMC)', 'Leucemia Linfocítica Aguda (LLA)', 'Mononucleosis Infecciosa'],
        correctAnswer: 'Leucemia Mieloide Crónica (LMC)',
        explanation: 'A diferencia de las leucemias agudas donde hay un "hiato leucémico" (blastos y células maduras, pero no intermedias), la LMC en fase crónica se caracteriza por una proliferación ordenada pero masiva de toda la línea mieloide.'
      },
      {
        id: 'case-04-q5',
        question: '¿Cómo se esperaría encontrar la actividad de la enzima Fosfatasa Alcalina Leucocitaria (FAL) en los neutrófilos de esta paciente?',
        options: ['Aumentada', 'Normal', 'Disminuida o ausente', 'Variable'],
        correctAnswer: 'Disminuida o ausente',
        explanation: 'Un puntaje bajo de FAL es un hallazgo clásico en la LMC, que ayuda a diferenciarla de una reacción leucemoide (infecciosa), donde la FAL estaría aumentada.'
      },
      {
        id: 'case-04-q6',
        question: 'La trombocitosis en este caso es parte de la enfermedad de base, que es un(a):',
        options: ['Trastorno reactivo', 'Neoplasia mieloproliferativa', 'Enfermedad autoinmune', 'Trastorno del almacenamiento lisosomal'],
        correctAnswer: 'Neoplasia mieloproliferativa',
        explanation: 'La LMC es una neoplasia mieloproliferativa, lo que significa que hay una producción clonal y excesiva de células de la línea mieloide. Esto incluye no solo a los granulocitos, sino a menudo también a las plaquetas (trombocitosis) y a veces a los eritrocitos.'
      },
      {
        id: 'case-04-q7',
        question: 'El tratamiento moderno para la LMC se basa en:',
        options: ['Quimioterapia intensiva', 'Transfusión de plaquetas', 'Inhibidores de la tirosina quinasa (ej. Imatinib)', 'Esplenectomía'],
        correctAnswer: 'Inhibidores de la tirosina quinasa (ej. Imatinib)',
        explanation: 'El descubrimiento de la alteración genética BCR-ABL1 permitió el desarrollo de terapias dirigidas como el Imatinib, que inhiben específicamente la actividad de la proteína tirosina quinasa anormal, revolucionando el tratamiento de la LMC.'
      },
      {
        id: 'case-04-q8',
        question: 'La fase de la LMC descrita en este caso es la:',
        options: ['Fase acelerada', 'Crisis blástica', 'Fase crónica', 'Fase terminal'],
        correctAnswer: 'Fase crónica',
        explanation: 'El cuadro clínico (síntomas constitucionales, esplenomegalia) y hematológico (hiperleucocitosis con espectro madurativo, <20% de blastos) son típicos de la fase crónica, que es como se diagnostican la mayoría de los pacientes.'
      },
      {
        id: 'case-04-q9',
        question: '¿Cuál es el recuento absoluto de basófilos en esta paciente (en células/µL)?',
        options: ['8000', '12400', '650', '1550'],
        correctAnswer: '12400',
        explanation: 'El recuento absoluto de basófilos se calcula como (8 / 100) * 155,000/µL = 12,400/µL. Este valor está marcadamente elevado.'
      },
      {
        id: 'case-04-q10',
        question: 'La anemia en la LMC se debe principalmente a:',
        options: ['Deficiencia de hierro', 'Pérdida de sangre', 'Infiltración y desplazamiento de la eritropoyesis normal en la médula ósea', 'Hemólisis'],
        correctAnswer: 'Infiltración y desplazamiento de la eritropoyesis normal en la médula ósea',
        explanation: 'La proliferación masiva de células granulocíticas leucémicas en la médula ósea "ahoga" o desplaza a los precursores eritroides normales, llevando a una producción insuficiente de glóbulos rojos.'
      }
    ]
  },
  {
    id: 'case-05',
    caseTitle: 'Mononucleosis Infecciosa',
    clinicalHistory: 'Adolescente de 17 años consulta por fiebre, dolor de garganta intenso (faringitis) y malestar general desde hace una semana. Al examen físico, se observan amígdalas hipertróficas con exudado blanquecino, adenopatías cervicales posteriores dolorosas y esplenomegalia leve.',
    hemogramResults: [
      { parameter: 'Glóbulos Rojos (RBC)', value: '4.6 x10¹²/L', ref: '4.5-5.9', status: 'Normal' },
      { parameter: 'Hemoglobina (HGB)', value: '14.0 g/dL', ref: '13.0-17.5', status: 'Normal' },
      { parameter: 'Leucocitos (WBC)', value: '15.2 x10⁹/L', ref: '4.4-11.3', status: 'Alto' },
      { parameter: 'Neutrófilos %', value: '25 %', ref: '40-75', status: 'Bajo' },
      { parameter: 'Linfocitos %', value: '65 %', ref: '20-45', status: 'Alto' },
      { parameter: 'Linfocitos Atípicos %', value: '20 %', ref: '0-5', status: 'Alto' },
      { parameter: 'Monocitos %', value: '10 %', ref: '2-10', status: 'Normal' },
      { parameter: 'Plaquetas (PLT)', value: '130 x10⁹/L', ref: '150-400', status: 'Bajo' },
    ],
    diagnosticInterpretation: 'El paciente presenta leucocitosis con una linfocitosis absoluta predominante. Un hallazgo clave es la presencia de un alto porcentaje de linfocitos atípicos (o reactivos), que son linfocitos T activados en respuesta a la infección viral. Hay una trombocitopenia leve, que es común en esta condición. La tríada clínica (fiebre, faringitis, adenopatías) junto con la linfocitosis atípica en el hemograma son altamente sugestivas de Mononucleosis Infecciosa, causada por el virus de Epstein-Barr (VEB). El diagnóstico se puede confirmar con pruebas serológicas (anticuerpos heterófilos o específicos para VEB).',
    questions: [
       {
        id: 'case-05-q1',
        question: 'Los "Linfocitos Atípicos" que se observan en este caso son típicamente:',
        options: ['Linfocitos B infectados por el virus', 'Linfocitos T CD8+ activados', 'Células plasmáticas inmaduras', 'Linfoblastos malignos'],
        correctAnswer: 'Linfocitos T CD8+ activados',
        explanation: 'Los linfocitos atípicos, también llamados células de Downey o linfocitos reactivos, son en su mayoría linfocitos T citotóxicos (CD8+) que se activan para destruir a los linfocitos B infectados por el virus de Epstein-Barr.'
      },
      {
        id: 'case-05-q2',
        question: 'El agente etiológico más común de la Mononucleosis Infecciosa es:',
        options: ['Citomegalovirus (CMV)', 'Virus de la Inmunodeficiencia Humana (VIH)', 'Virus de Epstein-Barr (VEB)', 'Virus de la Hepatitis B'],
        correctAnswer: 'Virus de Epstein-Barr (VEB)',
        explanation: 'El VEB, un miembro de la familia de los herpesvirus, es el causante de la gran mayoría de los casos de mononucleosis infecciosa.'
      },
      {
        id: 'case-05-q3',
        question: '¿Cuál es el recuento absoluto de linfocitos en este paciente (en células/µL)?',
        options: ['9880', '15200', '3800', '3040'],
        correctAnswer: '9880',
        explanation: 'El recuento absoluto se calcula multiplicando el porcentaje total de linfocitos (65%) por el recuento total de leucocitos: (65 / 100) * 15,200/µL = 9,880/µL. Esto representa una linfocitosis absoluta.'
      },
      {
        id: 'case-05-q4',
        question: 'La trombocitopenia leve observada en este caso es:',
        options: ['Un hallazgo muy raro y preocupante', 'Un hallazgo común, probablemente de mecanismo inmune', 'Un error del laboratorio', 'Indicativo de una leucemia aguda'],
        correctAnswer: 'Un hallazgo común, probablemente de mecanismo inmune',
        explanation: 'Una trombocitopenia leve y transitoria se observa en aproximadamente el 50% de los pacientes con mononucleosis infecciosa. Se cree que es causada por la producción de anticuerpos que reaccionan de forma cruzada con las plaquetas.'
      },
      {
        id: 'case-05-q5',
        question: 'El término "neutropenia relativa" en este hemograma significa que:',
        options: ['El número absoluto de neutrófilos es bajo', 'El porcentaje de neutrófilos es bajo, aunque el número absoluto puede ser normal', 'Los neutrófilos no funcionan correctamente', 'Los neutrófilos son inmaduros'],
        correctAnswer: 'El porcentaje de neutrófilos es bajo, aunque el número absoluto puede ser normal',
        explanation: 'El porcentaje de neutrófilos es del 25% (bajo), lo que se denomina neutropenia relativa. Sin embargo, el recuento absoluto es (25/100)*15200 = 3800/µL, que está dentro del rango normal. El porcentaje baja porque la población de linfocitos ha aumentado masivamente.'
      },
      {
        id: 'case-05-q6',
        question: 'Una prueba rápida para la mononucleosis es la detección de anticuerpos heterófilos, conocida como:',
        options: ['Prueba de Coombs', 'Prueba de Monospot', 'Prueba de ELISA para VIH', 'Prueba de Tzanck'],
        correctAnswer: 'Prueba de Monospot',
        explanation: 'La prueba de Monospot detecta anticuerpos heterófilos que aglutinan eritrocitos de caballo. Es una prueba rápida y útil, aunque puede ser negativa al inicio de la enfermedad (especialmente en niños pequeños).'
      },
      {
        id: 'case-05-q7',
        question: 'Morfologicamente, un linfocito atípico se caracteriza por:',
        options: ['Núcleo pequeño y redondo, citoplasma escaso', 'Núcleo bilobulado y gránulos rojos', 'Citoplasma abundante, a menudo indentado por los eritrocitos adyacentes, y núcleo con cromatina menos condensada', 'Ausencia de núcleo'],
        correctAnswer: 'Citoplasma abundante, a menudo indentado por los eritrocitos adyacentes, y núcleo con cromatina menos condensada',
        explanation: 'Los linfocitos atípicos son más grandes que los linfocitos normales, con citoplasma basófilo abundante que parece "abrazar" a los glóbulos rojos cercanos, y un núcleo más irregular y con cromatina laxa.'
      },
      {
        id: 'case-05-q8',
        question: '¿Por qué es importante recomendar a este paciente evitar deportes de contacto durante varias semanas?',
        options: ['Por el riesgo de sangrado debido a la trombocitopenia', 'Por el riesgo de ruptura esplénica debido a la esplenomegalia', 'Por el riesgo de fracturas patológicas', 'Por el riesgo de contagio a otros jugadores'],
        correctAnswer: 'Por el riesgo de ruptura esplénica debido a la esplenomegalia',
        explanation: 'La esplenomegalia (agrandamiento del bazo) hace que el órgano sea más frágil y susceptible a la ruptura por un traumatismo abdominal, lo que constituye una emergencia médica grave. Por ello se recomienda reposo deportivo.'
      },
      {
        id: 'case-05-q9',
        question: '¿Qué célula es la principal diana de la infección por el Virus de Epstein-Barr (VEB)?',
        options: ['Neutrófilos', 'Eritrocitos', 'Linfocitos B', 'Monocitos'],
        correctAnswer: 'Linfocitos B',
        explanation: 'El VEB infecta principalmente a los linfocitos B a través del receptor CD21. La respuesta inmune que vemos (linfocitos atípicos) es la de los linfocitos T tratando de eliminar a los linfocitos B infectados.'
      },
      {
        id: 'case-05-q10',
        question: 'Si los resultados serológicos para VEB fueran negativos, ¿qué otro virus sería el principal sospechoso de causar un síndrome mononucleósico similar?',
        options: ['Virus del Sarampión', 'Virus de la Influenza', 'Citomegalovirus (CMV)', 'Rotavirus'],
        correctAnswer: 'Citomegalovirus (CMV)',
        explanation: 'El CMV es la causa más común de mononucleosis heterófilo-negativa. Otros agentes incluyen Toxoplasma gondii y la primoinfección por VIH.'
      }
    ]
  },
  {
    id: 'case-06',
    caseTitle: 'Anemia Aplásica',
    clinicalHistory: 'Mujer de 34 años consulta por fatiga extrema, aparición de múltiples hematomas (equimosis) ante traumas mínimos y gingivorragia (sangrado de encías) al cepillarse los dientes. No tiene antecedentes médicos de importancia y no toma medicamentos de forma crónica.',
    hemogramResults: [
      { parameter: 'Glóbulos Rojos (RBC)', value: '1.9 x10¹²/L', ref: '4.1-5.1', status: 'Bajo' },
      { parameter: 'Hemoglobina (HGB)', value: '6.5 g/dL', ref: '12.0-15.0', status: 'Bajo' },
      { parameter: 'Hematocrito (HCT)', value: '20 %', ref: '36-46', status: 'Bajo' },
      { parameter: 'VCM', value: '105.3 fL', ref: '82-96', status: 'Alto' },
      { parameter: 'Reticulocitos %', value: '0.1 %', ref: '0.5-2.0', status: 'Muy Bajo' },
      { parameter: 'Leucocitos (WBC)', value: '1.2 x10⁹/L', ref: '4.4-11.3', status: 'Bajo' },
      { parameter: 'Neutrófilos (Absoluto)', value: '0.4 x10⁹/L', ref: '1.8-7.7', status: 'Muy Bajo' },
      { parameter: 'Plaquetas (PLT)', value: '18 x10⁹/L', ref: '150-400', status: 'Muy Bajo' },
    ],
    diagnosticInterpretation: 'Este hemograma demuestra una pancitopenia severa: anemia (normocítica a macrocítica), leucopenia con neutropenia severa, y trombocitopenia profunda. El hallazgo más crítico es el recuento de reticulocitos extremadamente bajo, lo que indica un fallo en la producción de la médula ósea (anemia arregenerativa). La combinación de pancitopenia y reticulocitopenia es el sello distintivo de la Anemia Aplásica. El diagnóstico definitivo requiere una biopsia de médula ósea, que mostraría una médula hipocelular.',
    questions: [
       {
        id: 'case-06-q1',
        question: '¿Qué resultado del hemograma es el más crucial para indicar que la causa de la anemia es un fallo de producción medular?',
        options: ['La trombocitopenia severa', 'La neutropenia severa', 'El VCM ligeramente alto', 'El recuento de reticulocitos del 0.1%'],
        correctAnswer: 'El recuento de reticulocitos del 0.1%',
        explanation: 'Un recuento de reticulocitos muy bajo (reticulocitopenia) en el contexto de una anemia indica que la médula ósea no está respondiendo adecuadamente; es una anemia "arregenerativa", apuntando a un problema de producción como la anemia aplásica.'
      },
      {
        id: 'case-06-q2',
        question: 'La combinación de anemia, leucopenia y trombocitopenia se denomina:',
        options: ['Hemólisis', 'Pancitopenia', 'Reacción leucemoide', 'Linfocitosis'],
        correctAnswer: 'Pancitopenia',
        explanation: 'Pancitopenia es el término médico que describe la deficiencia de las tres líneas celulares sanguíneas, lo cual es característico de un fallo medular global.'
      },
      {
        id: 'case-06-q3',
        question: 'Los hematomas y el sangrado de encías de la paciente se deben directamente a la:',
        options: ['Anemia', 'Neutropenia', 'Trombocitopenia', 'Macrocitosis'],
        correctAnswer: 'Trombocitopenia',
        explanation: 'Las plaquetas son esenciales para la hemostasia primaria. Un recuento tan bajo como 18,000/µL aumenta drásticamente el riesgo de sangrado espontáneo o ante traumas mínimos.'
      },
      {
        id: 'case-06-q4',
        question: '¿Qué hallazgo se esperaría en una biopsia de médula ósea de esta paciente?',
        options: ['Médula hipercelular con predominio de blastos', 'Médula con fibrosis extensa', 'Médula hipocelular con reemplazo por tejido graso', 'Médula con infiltración de células plasmáticas'],
        correctAnswer: 'Médula hipocelular con reemplazo por tejido graso',
        explanation: 'La anemia aplásica se define por una médula ósea "vacía" o hipocelular, donde las células madre hematopoyéticas han desaparecido y han sido reemplazadas por grasa.'
      },
      {
        id: 'case-06-q5',
        question: 'La neutropenia severa (recuento absoluto < 500/µL) pone a la paciente en alto riesgo de:',
        options: ['Trombosis', 'Reacciones alérgicas', 'Infecciones bacterianas y fúngicas graves', 'Crisis hemolíticas'],
        correctAnswer: 'Infecciones bacterianas y fúngicas graves',
        explanation: 'Los neutrófilos son la principal defensa contra bacterias y hongos. Un recuento tan bajo deja al paciente extremadamente vulnerable a infecciones que pueden ser mortales.'
      },
      {
        id: 'case-06-q6',
        question: 'El VCM está ligeramente elevado (macrocitosis). En el contexto de la aplasia medular, esto puede deberse a:',
        options: ['Deficiencia de Vitamina B12 concurrente', 'Un artefacto del analizador', 'Una respuesta de "estrés" de la eritropoyesis residual, que libera reticulocitos grandes', 'La transfusión de sangre'],
        correctAnswer: 'Una respuesta de "estrés" de la eritropoyesis residual, que libera reticulocitos grandes',
        explanation: 'Aunque el recuento de reticulocitos es bajo en general, las pocas células que se producen pueden ser liberadas prematuramente, siendo más grandes (reticulocitos de estrés), lo que eleva el VCM promedio. No se debe confundir con la anemia megaloblástica.'
      },
      {
        id: 'case-06-q7',
        question: '¿Cuál es la causa más común de la anemia aplásica adquirida?',
        options: ['Genética', 'Idiopática (probablemente autoinmune)', 'Exposición a radiación', 'Deficiencia nutricional'],
        correctAnswer: 'Idiopática (probablemente autoinmune)',
        explanation: 'En más del 70% de los casos, no se identifica una causa clara (idiopática). La evidencia sugiere que en muchos de estos casos, el sistema inmune del propio paciente (linfocitos T) ataca y destruye las células madre hematopoyéticas.'
      },
      {
        id: 'case-06-q8',
        question: 'A diferencia de las leucemias agudas, en el frotis de sangre periférica de una anemia aplásica NO se observan:',
        options: ['Plaquetas gigantes', 'Anisocitosis', 'Blastos u otras células inmaduras', 'Linfocitos'],
        correctAnswer: 'Blastos u otras células inmaduras',
        explanation: 'La anemia aplásica es un fallo cuantitativo (no hay producción), no cualitativo ni una proliferación maligna. Por lo tanto, no se encuentran blastos circulantes, lo que la diferencia de una leucemia aguda que también puede presentarse con pancitopenia.'
      },
      {
        id: 'case-06-q9',
        question: 'El tratamiento para pacientes jóvenes con anemia aplásica severa, si se encuentra un donante compatible, es:',
        options: ['Transfusiones de por vida', 'Tratamiento con eritropoyetina', 'Trasplante de médula ósea alogénico', 'Esplenectomía'],
        correctAnswer: 'Trasplante de médula ósea alogénico',
        explanation: 'El trasplante de médula ósea de un donante compatible (generalmente un hermano) es el tratamiento curativo de elección para pacientes jóvenes, ya que reemplaza las células madre defectuosas.'
      },
      {
        id: 'case-06-q10',
        question: 'La fatiga extrema que siente la paciente es un síntoma directo de la:',
        options: ['Neutropenia', 'Anemia', 'Trombocitopenia', 'Ansiedad'],
        correctAnswer: 'Anemia',
        explanation: 'La hemoglobina es la encargada de transportar oxígeno a los tejidos. Una hemoglobina tan baja como 6.5 g/dL causa una severa hipoxia tisular, que se manifiesta como fatiga, debilidad y disnea.'
      }
    ]
  },
  {
    id: 'case-07',
    caseTitle: 'Policitemia Vera',
    clinicalHistory: 'Hombre de 62 años consulta por cefaleas persistentes, mareos y un prurito intenso (picazón) que empeora después de una ducha caliente. Su esposa ha notado que su cara tiene una coloración rojiza (plétora facial). Refiere también episodios de dolor urente en manos y pies (eritromelalgia).',
    hemogramResults: [
      { parameter: 'Glóbulos Rojos (RBC)', value: '7.1 x10¹²/L', ref: '4.5-5.9', status: 'Alto' },
      { parameter: 'Hemoglobina (HGB)', value: '19.8 g/dL', ref: '13.0-17.5', status: 'Alto' },
      { parameter: 'Hematocrito (HCT)', value: '60 %', ref: '40-50', status: 'Alto' },
      { parameter: 'VCM', value: '84.5 fL', ref: '82-96', status: 'Normal' },
      { parameter: 'Leucocitos (WBC)', value: '14.5 x10⁹/L', ref: '4.4-11.3', status: 'Alto' },
      { parameter: 'Plaquetas (PLT)', value: '550 x10⁹/L', ref: '150-400', status: 'Alto' },
      { parameter: 'Eritropoyetina (EPO) Sérica', value: 'Baja', ref: 'Normal', status: 'Anormal' },
    ],
    diagnosticInterpretation: 'El paciente presenta una poliglobulia (aumento de RBC, Hb y Hct), leucocitosis leve y trombocitosis. Este aumento de las tres series mieloides (panmielosis) es característico de una neoplasia mieloproliferativa. La combinación con síntomas de hiperviscosidad (cefalea, mareos), prurito acuagénico y eritromelalgia, junto con un nivel de EPO sérica bajo (indicando que la producción de eritrocitos es independiente de EPO), son los criterios diagnósticos clásicos para la Policitemia Vera. Se debe buscar la mutación JAK2 V617F, presente en más del 95% de los casos.',
    questions: [
      {
        id: 'case-07-q1',
        question: 'En un paciente con Policitemia Vera, ¿por qué el nivel de Eritropoyetina (EPO) sérica suele estar bajo?',
        options: ['Porque los riñones dejan de producir EPO', 'Porque la médula ósea no responde a la EPO', 'Porque la producción de glóbulos rojos es autónoma y suprime la producción renal de EPO', 'Porque la EPO es consumida rápidamente por las células'],
        correctAnswer: 'Porque la producción de glóbulos rojos es autónoma y suprime la producción renal de EPO',
        explanation: 'En la Policitemia Vera, una mutación (usualmente JAK2) causa que la médula ósea produzca glóbulos rojos de forma descontrolada e independiente de la EPO. El alto recuento de glóbulos rojos resultante genera una retroalimentación negativa que suprime la producción de EPO por los riñones.'
      },
      {
        id: 'case-07-q2',
        question: '¿Qué es la "plétora facial"?',
        options: ['Palidez en la cara', 'Ictericia (color amarillo)', 'Una coloración rojiza o purpúrea de la piel, especialmente en la cara', 'Hematomas en la cara'],
        correctAnswer: 'Una coloración rojiza o purpúrea de la piel, especialmente en la cara',
        explanation: 'La plétora es causada por el aumento masivo de la masa de glóbulos rojos en los vasos sanguíneos capilares de la piel, dándole una apariencia rojiza.'
      },
      {
        id: 'case-07-q3',
        question: 'El aumento del hematocrito al 60% tiene como principal consecuencia un aumento de:',
        options: ['La capacidad de transporte de oxígeno', 'La viscosidad sanguínea', 'La velocidad de sedimentación', 'La flexibilidad de los eritrocitos'],
        correctAnswer: 'La viscosidad sanguínea',
        explanation: 'Un hematocrito tan elevado hace que la sangre sea mucho más "espesa" o viscosa, lo que dificulta su flujo por los vasos sanguíneos y es la causa de muchos síntomas (cefalea, mareos) y del aumento del riesgo de trombosis.'
      },
      {
        id: 'case-07-q4',
        question: 'La mutación más comúnmente asociada a la Policitemia Vera se encuentra en el gen:',
        options: ['BCR-ABL1', 'MPL', 'CALR', 'JAK2'],
        correctAnswer: 'JAK2',
        explanation: 'La mutación V617F en el gen JAK2 está presente en más del 95% de los pacientes con Policitemia Vera y es un criterio mayor para el diagnóstico.'
      },
      {
        id: 'case-07-q5',
        question: '¿Qué es el prurito acuagénico?',
        options: ['Alergia al agua', 'Picazón intensa desencadenada por el contacto con el agua, sin lesiones cutáneas visibles', 'Sarpullido causado por el agua caliente', 'Piel seca después de la ducha'],
        correctAnswer: 'Picazón intensa desencadenada por el contacto con el agua, sin lesiones cutáneas visibles',
        explanation: 'Es un síntoma muy característico de la Policitemia Vera, probablemente relacionado con la liberación de histamina y otras sustancias por parte de los basófilos y mastocitos anormales.'
      },
      {
        id: 'case-07-q6',
        question: 'El tratamiento principal para reducir rápidamente el hematocrito y el riesgo de trombosis en estos pacientes es:',
        options: ['Quimioterapia', 'Flebotomía terapéutica', 'Administración de hierro', 'Terapia con aspirina'],
        correctAnswer: 'Flebotomía terapéutica',
        explanation: 'La flebotomía (extracción de sangre) es el tratamiento de primera línea para reducir la masa eritrocitaria y el hematocrito a niveles más seguros (<45%), disminuyendo así la viscosidad sanguínea y los síntomas.'
      },
      {
        id: 'case-07-q7',
        question: '¿Cuál es la principal complicación a largo plazo que enfrentan los pacientes con Policitemia Vera?',
        options: ['Infecciones severas', 'Eventos trombóticos (arteriales y venosos)', 'Hemorragias incontrolables', 'Anemia severa'],
        correctAnswer: 'Eventos trombóticos (arteriales y venosos)',
        explanation: 'El aumento de la viscosidad sanguínea y la activación plaquetaria aumentan significativamente el riesgo de formación de coágulos, como infartos de miocardio, accidentes cerebrovasculares o trombosis venosa profunda.'
      },
      {
        id: 'case-07-q8',
        question: 'La leucocitosis y trombocitosis asociadas indican que la Policitemia Vera es un trastorno de:',
        options: ['Solo la línea eritroide', 'La célula madre hematopoyética (panmielosis)', 'El sistema linfoide', 'El sistema inmune'],
        correctAnswer: 'La célula madre hematopoyética (panmielosis)',
        explanation: 'La mutación ocurre en una célula madre temprana, por lo que afecta a la proliferación de todas las líneas mieloides: eritroide (poliglobulia), granulocítica (leucocitosis) y megacariocítica (trombocitosis).'
      },
      {
        id: 'case-07-q9',
        question: '¿Cuál sería el diagnóstico diferencial si el paciente tuviera poliglobulia pero con un nivel de EPO sérica ALTO?',
        options: ['Policitemia Vera', 'Policitemia secundaria (hipóxica o por tumor productor de EPO)', 'Trombocitemia esencial', 'Mielofibrosis primaria'],
        correctAnswer: 'Policitemia secundaria (hipóxica o por tumor productor de EPO)',
        explanation: 'Una EPO alta indica que la médula ósea está respondiendo a un estímulo externo. Esto ocurre en la policitemia secundaria, ya sea por hipoxia crónica (EPOC, vivir en altura) o por un tumor (renal, hepático) que produce EPO de forma anómala.'
      },
      {
        id: 'case-07-q10',
        question: 'El término "eritromelalgia" se refiere a:',
        options: ['Dolor muscular', 'Dolor de cabeza intenso', 'Dolor urente, enrojecimiento y calor en manos y pies', 'Dolor articular'],
        correctAnswer: 'Dolor urente, enrojecimiento y calor en manos y pies',
        explanation: 'Es un síntoma causado por la oclusión de pequeños vasos sanguíneos por agregados de plaquetas activadas. Típicamente responde muy bien a la aspirina.'
      }
    ]
  },
  {
    id: 'case-08',
    caseTitle: 'Talasemia Menor (Rasgo Talasémico)',
    clinicalHistory: 'Mujer de 25 años, de ascendencia mediterránea, asintomática, se realiza un hemograma de rutina como parte de un chequeo pre-concepcional. No refiere fatiga ni otros síntomas. Su examen físico es completamente normal.',
    hemogramResults: [
      { parameter: 'Glóbulos Rojos (RBC)', value: '5.9 x10¹²/L', ref: '4.1-5.1', status: 'Alto' },
      { parameter: 'Hemoglobina (HGB)', value: '10.8 g/dL', ref: '12.0-15.0', status: 'Bajo' },
      { parameter: 'Hematocrito (HCT)', value: '34 %', ref: '36-46', status: 'Bajo' },
      { parameter: 'VCM', value: '57.6 fL', ref: '82-96', status: 'Muy Bajo' },
      { parameter: 'HCM', value: '18.3 pg', ref: '28-33', status: 'Muy Bajo' },
      { parameter: 'CHCM', value: '31.8 g/dL', ref: '32-36', status: 'Normal' },
      { parameter: 'RDW', value: '13.5 %', ref: '12-14', status: 'Normal' },
    ],
    diagnosticInterpretation: 'El hemograma muestra una anemia leve (Hb 10.8) con una microcitosis y una hipocromía muy marcadas (VCM y HCM muy bajos). Un hallazgo clave es el recuento de glóbulos rojos, que está en el límite alto o incluso aumentado, y un RDW normal. Esta discordancia (muchos eritrocitos pero muy pequeños y pálidos, y de tamaño uniforme) es el patrón clásico del rasgo talasémico (generalmente beta-talasemia menor), y ayuda a diferenciarlo de la anemia ferropénica, donde el RDW suele estar alto y el recuento de GR bajo. El diagnóstico se confirma con una electroforesis de hemoglobina, que mostraría un aumento de la HbA2.',
    questions: [
      {
        id: 'case-08-q1',
        question: '¿Qué combinación de resultados diferencia principalmente a este rasgo talasémico de una anemia ferropénica típica?',
        options: ['VCM bajo y HGB baja', 'VCM bajo y RBC alto/normal', 'HGB baja y HCT bajo', 'CHCM normal y HCM bajo'],
        correctAnswer: 'VCM bajo y RBC alto/normal',
        explanation: 'Mientras que ambas condiciones presentan microcitosis (VCM bajo), la anemia ferropénica típicamente tiene un recuento de glóbulos rojos (RBC) bajo. En la talasemia menor, la médula intenta compensar la producción defectuosa de hemoglobina produciendo más eritrocitos (pero pequeños y pálidos), resultando en un RBC normal o incluso alto.'
      },
      {
        id: 'case-08-q2',
        question: 'La talasemia es un trastorno cuantitativo de la síntesis de:',
        options: ['El grupo Hemo', 'Las cadenas de globina de la hemoglobina', 'Membrana del eritrocito', 'Enzimas eritrocitarias'],
        correctAnswer: 'Las cadenas de globina de la hemoglobina',
        explanation: 'Las talasemias son un grupo de trastornos genéticos caracterizados por una producción reducida o ausente de una o más cadenas de globina (alfa o beta), lo que lleva a una hemoglobinización defectuosa.'
      },
      {
        id: 'case-08-q3',
        question: 'El RDW es normal en este caso porque:',
        options: ['No hay anisocitosis significativa', 'El analizador cometió un error', 'Todos los eritrocitos son uniformemente grandes', 'La paciente tiene deficiencia de hierro'],
        correctAnswer: 'No hay anisocitosis significativa',
        explanation: 'A diferencia de la ferropenia donde la disponibilidad de hierro es variable, en la talasemia menor el defecto genético es constante, por lo que todos los eritrocitos se producen de manera uniformemente pequeña. Esto resulta en un RDW normal.'
      },
      {
        id: 'case-08-q4',
        question: '¿Qué hallazgo se esperaría en la electroforesis de hemoglobina para confirmar un diagnóstico de rasgo de beta-talasemia?',
        options: ['Aumento de Hemoglobina S', 'Aumento de Hemoglobina Fetal (HbF)', 'Disminución de todas las hemoglobinas', 'Aumento de Hemoglobina A2 (HbA2)'],
        correctAnswer: 'Aumento de Hemoglobina A2 (HbA2)',
        explanation: 'En la beta-talasemia, hay una producción deficiente de cadenas beta. El cuerpo compensa aumentando la producción de cadenas delta, lo que lleva a un aumento característico del porcentaje de HbA2 (compuesta por cadenas alfa y delta).'
      },
      {
        id: 'case-08-q5',
        question: '¿Por qué es importante diagnosticar el rasgo talasémico, especialmente en un contexto pre-concepcional?',
        options: ['Porque requiere transfusiones de sangre mensuales', 'Por el riesgo de trombosis', 'Para consejo genético, por el riesgo de tener un hijo con talasemia mayor si la pareja también es portadora', 'Porque causa síntomas neurológicos severos'],
        correctAnswer: 'Para consejo genético, por el riesgo de tener un hijo con talasemia mayor si la pareja también es portadora',
        explanation: 'El rasgo talasémico es asintomático, pero si dos portadores tienen un hijo, existe un 25% de probabilidad de que el niño herede ambos genes defectuosos y padezca talasemia mayor, una forma grave de anemia que requiere tratamiento de por vida.'
      },
      {
        id: 'case-08-q6',
        question: '¿Qué tratamiento se le daría a esta paciente?',
        options: ['Suplementos de hierro', 'Vitamina B12', 'Transfusiones de sangre', 'Ninguno, solo seguimiento y consejo genético'],
        correctAnswer: 'Ninguno, solo seguimiento y consejo genético',
        explanation: 'El rasgo talasémico no requiere tratamiento. De hecho, administrar hierro a estos pacientes es incorrecto (a menos que tengan una deficiencia de hierro concomitante) y puede llevar a una sobrecarga de hierro.'
      },
      {
        id: 'case-08-q7',
        question: 'En el frotis de sangre periférica, además de microcitosis e hipocromía, ¿qué otra alteración morfológica es común encontrar en la talasemia?',
        options: ['Esferocitos', 'Células falciformes', 'Dianocitos (Target cells) y punteado basófilo', 'Neutrófilos hipersegmentados'],
        correctAnswer: 'Dianocitos (Target cells) y punteado basófilo',
        explanation: 'Debido al exceso de membrana en relación con el contenido de hemoglobina, los eritrocitos adoptan la forma de diana (target cell). El punteado basófilo también es un hallazgo frecuente.'
      },
      {
        id: 'case-08-q8',
        question: 'El Índice de Mentzer (VCM/Recuento de GR) es una fórmula simple para diferenciar ferropenia de talasemia. ¿Qué resultado sugeriría talasemia?',
        options: ['Índice > 13', 'Índice < 13', 'Índice igual a 13', 'El índice no es útil'],
        correctAnswer: 'Índice < 13',
        explanation: 'Un índice de Mentzer menor a 13 es sugestivo de rasgo talasémico (VCM bajo con GR alto), mientras que un índice mayor a 13 sugiere anemia ferropénica (VCM bajo con GR bajo). En este caso: 57.6 / 5.9 = 9.76, lo que apoya fuertemente la talasemia.'
      },
      {
        id: 'case-08-q9',
        question: 'La ascendencia mediterránea de la paciente es relevante porque:',
        options: ['La dieta mediterránea es baja en hierro', 'La talasemia es más prevalente en poblaciones de la cuenca del Mediterráneo, África y Sudeste Asiático', 'Aumenta el riesgo de infecciones', 'No tiene ninguna relevancia'],
        correctAnswer: 'La talasemia es más prevalente en poblaciones de la cuenca del Mediterráneo, África y Sudeste Asiático',
        explanation: 'La alta prevalencia en estas regiones se debe a que ser portador del rasgo talasémico confiere una protección relativa contra la malaria, una ventaja evolutiva histórica.'
      },
      {
        id: 'case-08-q10',
        question: '¿Por qué la CHCM es normal en este caso, a pesar de la hipocromía (HCM bajo)?',
        options: ['Es un error del laboratorio', 'Porque la CHCM no mide la cromía', 'Porque tanto el contenido de hemoglobina (numerador) como el volumen celular (denominador) están disminuidos proporcionalmente', 'Porque la paciente toma suplementos'],
        correctAnswer: 'Porque tanto el contenido de hemoglobina (numerador) como el volumen celular (denominador) están disminuidos proporcionalmente',
        explanation: 'La CHCM (Hb/Hct) se mantiene normal porque la reducción en la cantidad de hemoglobina por célula es compensada por la marcada reducción en el tamaño celular (microcitosis). Por esto, el HCM es un mejor indicador de hipocromía que la CHCM.'
      }
    ]
  },
  {
    id: 'case-09',
    caseTitle: 'Leucemia Linfocítica Crónica (LLC)',
    clinicalHistory: 'Hombre de 72 años es referido a hematología por su médico de cabecera tras un hallazgo incidental de leucocitosis en un análisis de sangre de rutina. El paciente se siente bien, sin fiebre, pérdida de peso ni sudoración. Al examen físico se palpan pequeñas adenopatías no dolorosas en cuello y axilas.',
    hemogramResults: [
      { parameter: 'Glóbulos Rojos (RBC)', value: '4.2 x10¹²/L', ref: '4.5-5.9', status: 'Normal' },
      { parameter: 'Hemoglobina (HGB)', value: '13.1 g/dL', ref: '13.0-17.5', status: 'Normal' },
      { parameter: 'Leucocitos (WBC)', value: '35.0 x10⁹/L', ref: '4.4-11.3', status: 'Alto' },
      { parameter: 'Neutrófilos %', value: '15 %', ref: '40-75', status: 'Bajo' },
      { parameter: 'Linfocitos %', value: '80 %', ref: '20-45', status: 'Alto' },
      { parameter: 'Monocitos %', value: '5 %', ref: '2-10', status: 'Normal' },
      { parameter: 'Plaquetas (PLT)', value: '180 x10⁹/L', ref: '150-400', status: 'Normal' },
    ],
    diagnosticInterpretation: 'El paciente presenta una leucocitosis a expensas de una linfocitosis absoluta marcada y persistente (35.000 * 0.80 = 28.000 linfocitos/µL). Las series roja y plaquetaria son normales en esta etapa. El frotis sanguíneo mostraría una población monótona de linfocitos pequeños y maduros, y la presencia de "sombras de Gumprecht" (restos de linfocitos frágiles). Este cuadro clínico y de laboratorio en un paciente mayor es característico de la Leucemia Linfocítica Crónica (LLC). El diagnóstico se confirma por inmunofenotipificación de los linfocitos en sangre periférica, que demostraría la clonalidad de linfocitos B (CD19+, CD5+, CD23+).',
    questions: [
      {
        id: 'case-09-q1',
        question: 'En un frotis de sangre de este paciente, ¿qué hallazgo morfológico sería característico, además de la linfocitosis?',
        options: ['Granulaciones tóxicas en neutrófilos', 'Neutrófilos hipersegmentados', 'Sombras de Gumprecht', 'Linfocitos con núcleo en forma de flor'],
        correctAnswer: 'Sombras de Gumprecht',
        explanation: 'Las sombras de Gumprecht son núcleos desnudos de linfocitos que se han roto durante la preparación del frotis. Son característicos de la LLC debido a la fragilidad de los linfocitos neoplásicos.'
      },
      {
        id: 'case-09-q2',
        question: '¿Cuál es el recuento absoluto de linfocitos en este paciente (en células/µL)?',
        options: ['35000', '28000', '7000', '5250'],
        correctAnswer: '28000',
        explanation: 'El recuento absoluto se calcula como (80 / 100) * 35,000/µL = 28,000/µL. Para el diagnóstico de LLC se requiere una linfocitosis monoclonal B persistente de >5,000/µL.'
      },
      {
        id: 'case-09-q3',
        question: 'La LLC es una neoplasia de:',
        options: ['Linfocitos T maduros', 'Linfocitos B maduros', 'Células madre mieloides', 'Linfoblastos'],
        correctAnswer: 'Linfocitos B maduros',
        explanation: 'La Leucemia Linfocítica Crónica es una proliferación clonal de linfocitos B de apariencia madura pero funcionalmente incompetentes.'
      },
      {
        id: 'case-09-q4',
        question: 'La mayoría de los pacientes con LLC al momento del diagnóstico se encuentran:',
        options: ['Gravemente enfermos con fiebre alta', 'Con sangrados incontrolables', 'En una fase agresiva llamada transformación de Richter', 'Asintomáticos, siendo un hallazgo casual en un análisis de sangre'],
        correctAnswer: 'Asintomáticos, siendo un hallazgo casual en un análisis de sangre',
        explanation: 'Más del 70% de los pacientes son diagnosticados de forma incidental durante un hemograma de rutina, como en este caso clínico, debido a la naturaleza crónica e indolente de la enfermedad en sus etapas iniciales.'
      },
      {
        id: 'case-09-q5',
        question: '¿Qué marcador de inmunofenotipificación es característico en los linfocitos de la LLC, a pesar de ser un marcador T?',
        options: ['CD19', 'CD20', 'CD5', 'CD23'],
        correctAnswer: 'CD5',
        explanation: 'Los linfocitos B de la LLC co-expresan de forma anómala el marcador de superficie CD5, que normalmente se encuentra en los linfocitos T. La combinación CD19+ (marcador B) y CD5+ es muy sugestiva de LLC.'
      },
      {
        id: 'case-09-q6',
        question: 'La neutropenia relativa (15%) en este caso se debe a:',
        options: ['Un fallo en la producción de neutrófilos', 'La destrucción de neutrófilos por autoanticuerpos', 'Un efecto "de dilución" por el masivo aumento de linfocitos', 'Una infección viral'],
        correctAnswer: 'Un efecto "de dilución" por el masivo aumento de linfocitos',
        explanation: 'Aunque el porcentaje es bajo, el recuento absoluto de neutrófilos es (15/100)*35000 = 5250/µL, que es normal. El porcentaje disminuye porque la población de linfocitos ha crecido enormemente, alterando las proporciones relativas.'
      },
      {
        id: 'case-09-q7',
        question: 'Una complicación común en etapas avanzadas de la LLC es la hipogammaglobulinemia, que conduce a:',
        options: ['Mayor riesgo de trombosis', 'Mayor riesgo de infecciones bacterianas recurrentes', 'Insuficiencia renal', 'Aumento de la presión arterial'],
        correctAnswer: 'Mayor riesgo de infecciones bacterianas recurrentes',
        explanation: 'A pesar de tener muchos linfocitos B, estos son disfuncionales y no producen anticuerpos (inmunoglobulinas) de manera efectiva. La hipogammaglobulinemia resultante deja al paciente vulnerable a infecciones, especialmente sinopulmonares.'
      },
      {
        id: 'case-09-q8',
        question: 'El tratamiento para un paciente asintomático en etapa temprana de LLC, como el de este caso, es:',
        options: ['Quimioterapia inmediata', 'Trasplante de médula ósea', 'Inmunoterapia', 'Observación y seguimiento ("Watch and Wait")'],
        correctAnswer: 'Observación y seguimiento ("Watch and Wait")',
        explanation: 'Los estudios han demostrado que iniciar el tratamiento en pacientes asintomáticos en etapa temprana no mejora la supervivencia y puede causar toxicidad innecesaria. El tratamiento se reserva para cuando aparecen síntomas o citopenias significativas.'
      },
      {
        id: 'case-09-q9',
        question: '¿Qué es la transformación de Richter?',
        options: ['La curación espontánea de la LLC', 'El desarrollo de una anemia hemolítica autoinmune', 'La transformación de la LLC en un linfoma agresivo de alto grado', 'La aparición de una segunda neoplasia no relacionada'],
        correctAnswer: 'La transformación de la LLC en un linfoma agresivo de alto grado',
        explanation: 'Es una complicación temida pero rara de la LLC, donde la enfermedad se vuelve mucho más agresiva, típicamente un linfoma difuso de células B grandes. Se sospecha ante un rápido crecimiento de los ganglios, fiebre y empeoramiento clínico.'
      },
      {
        id: 'case-09-q10',
        question: 'En este caso, las series roja y plaquetaria son normales. Si empezaran a disminuir, la causa más probable sería:',
        options: ['Deficiencia de hierro', 'Hemólisis', 'Infiltración progresiva de la médula ósea por los linfocitos leucémicos', 'Pérdida de sangre'],
        correctAnswer: 'Infiltración progresiva de la médula ósea por los linfocitos leucémicos',
        explanation: 'A medida que la enfermedad progresa, la acumulación masiva de linfocitos en la médula ósea desplaza y suprime la producción normal de glóbulos rojos y plaquetas, llevando a anemia y trombocitopenia.'
      }
    ]
  },
  {
    id: 'case-10',
    caseTitle: 'Púrpura Trombocitopénica Inmune (PTI)',
    clinicalHistory: 'Niña de 8 años es llevada a la consulta por su madre debido a la aparición repentina de múltiples petequias (puntos rojos pequeños) en las piernas y algunos hematomas en los brazos sin trauma aparente. Hace dos semanas, la niña tuvo un cuadro de infección respiratoria viral que se resolvió espontáneamente. No presenta fiebre ni otros síntomas sistémicos.',
    hemogramResults: [
      { parameter: 'Glóbulos Rojos (RBC)', value: '4.5 x10¹²/L', ref: '3.7-5.7', status: 'Normal' },
      { parameter: 'Hemoglobina (HGB)', value: '12.5 g/dL', ref: '10.7-14.7', status: 'Normal' },
      { parameter: 'Leucocitos (WBC)', value: '7.0 x10⁹/L', ref: '4.5-13.5', status: 'Normal' },
      { parameter: 'Fórmula Diferencial', value: 'Normal', ref: '-', status: 'Normal' },
      { parameter: 'Plaquetas (PLT)', value: '12 x10⁹/L', ref: '150-400', status: 'Muy Bajo' },
    ],
    diagnosticInterpretation: 'El hemograma muestra una trombocitopenia severa y aislada, con las series roja y blanca completamente normales. En el frotis se observarían plaquetas escasas, algunas de ellas de gran tamaño (macroplaquetas), indicando una producción medular aumentada en respuesta a la destrucción periférica. La historia de una infección viral reciente seguida de la aparición de petequias y trombocitopenia aislada es el cuadro clásico de la Púrpura Trombocitopénica Inmune (PTI) aguda de la infancia. Es un diagnóstico de exclusión, pero el cuadro clínico y de laboratorio es altamente sugestivo.',
    questions: [
      {
        id: 'case-10-q1',
        question: '¿Por qué es importante observar que las series roja y blanca son normales en este caso?',
        options: ['Para confirmar la infección viral', 'Para descartar un fallo de la médula ósea (pancitopenia)', 'Para asegurar que la niña no tiene anemia', 'Porque indica que la PTI es crónica'],
        correctAnswer: 'Para descartar un fallo de la médula ósea (pancitopenia)',
        explanation: 'El hallazgo de una trombocitopenia "aislada" es clave. Si las otras líneas celulares (roja y blanca) también estuvieran bajas, se debería sospechar de un problema de producción en la médula ósea, como anemia aplásica o una infiltración leucémica, en lugar de una destrucción periférica de plaquetas como en la PTI.'
      },
      {
        id: 'case-10-q2',
        question: 'Las petequias son pequeñas hemorragias puntiformes. ¿Por qué aparecen en la trombocitopenia severa?',
        options: ['Porque los vasos sanguíneos se inflaman', 'Porque los glóbulos rojos son defectuosos', 'Porque las plaquetas son necesarias para mantener la integridad de los capilares', 'Porque la sangre es menos viscosa'],
        correctAnswer: 'Porque las plaquetas son necesarias para mantener la integridad de los capilares',
        explanation: 'Las plaquetas no solo forman coágulos, sino que también "parchan" constantemente los pequeños defectos en el endotelio de los vasos capilares. Sin suficientes plaquetas, los glóbulos rojos se extravasan, formando petequias.'
      },
      {
        id: 'case-10-q3',
        question: '¿Cuál es el mecanismo fisiopatológico subyacente de la PTI?',
        options: ['Producción insuficiente de plaquetas en la médula ósea', 'Destrucción de plaquetas en el bazo mediada por autoanticuerpos', 'Secuestro de plaquetas en un bazo agrandado', 'Consumo de plaquetas por coagulación intravascular'],
        correctAnswer: 'Destrucción de plaquetas en el bazo mediada por autoanticuerpos',
        explanation: 'En la PTI, el sistema inmune produce anticuerpos (generalmente IgG) que se unen a las plaquetas. Estas plaquetas "marcadas" son reconocidas y destruidas por los macrófagos, principalmente en el bazo.'
      },
      {
        id: 'case-10-q4',
        question: 'En un frotis de sangre de esta paciente, la presencia de plaquetas grandes (macroplaquetas) sugiere que:',
        options: ['La médula ósea no está funcionando', 'La médula ósea está intentando compensar la destrucción, liberando plaquetas jóvenes y grandes', 'Es un artefacto de la tinción', 'La enfermedad es de origen genético'],
        correctAnswer: 'La médula ósea está intentando compensar la destrucción, liberando plaquetas jóvenes y grandes',
        explanation: 'La presencia de macroplaquetas indica que la megacariopoyesis (producción de plaquetas) en la médula ósea está activa y aumentada, lo cual es la respuesta esperada a una destrucción periférica y ayuda a descartar un fallo de producción.'
      },
      {
        id: 'case-10-q5',
        question: 'La PTI en niños, como en este caso, a menudo tiene un curso:',
        options: ['Crónico y que requiere tratamiento de por vida', 'Agudo y autolimitado, con resolución espontánea en semanas o meses', 'Rápidamente fatal si no se trata', 'Que siempre se convierte en lupus'],
        correctAnswer: 'Agudo y autolimitado, con resolución espontánea en semanas o meses',
        explanation: 'A diferencia de la PTI en adultos, que a menudo es crónica, la PTI de la infancia es típicamente aguda, post-infecciosa y se resuelve en más del 80% de los casos sin tratamiento o con tratamiento a corto plazo.'
      },
      {
        id: 'case-10-q6',
        question: 'El tratamiento de primera línea para un niño con PTI y sangrado significativo suele ser:',
        options: ['Transfusión de plaquetas', 'Antibióticos', 'Esplenectomía', 'Corticoides o Inmunoglobulina Intravenosa (IVIG)'],
        correctAnswer: 'Corticoides o Inmunoglobulina Intravenosa (IVIG)',
        explanation: 'El objetivo es disminuir rápidamente la destrucción de plaquetas. Los corticoides suprimen el sistema inmune, mientras que la IVIG "satura" a los macrófagos del bazo, impidiendo que destruyan las plaquetas marcadas con anticuerpos.'
      },
      {
        id: 'case-10-q7',
        question: '¿Por qué la transfusión de plaquetas no suele ser el tratamiento de elección, excepto en casos de hemorragia potencialmente mortal?',
        options: ['Porque no hay plaquetas disponibles', 'Porque las plaquetas transfundidas también serán destruidas rápidamente por los anticuerpos', 'Porque causa reacciones alérgicas severas', 'Porque es demasiado cara'],
        correctAnswer: 'Porque las plaquetas transfundidas también serán destruidas rápidamente por los anticuerpos',
        explanation: 'Dado que el problema es la destrucción mediada por anticuerpos, las plaquetas transfundidas también serán marcadas y eliminadas, resultando en un aumento transitorio y mínimo del recuento plaquetario.'
      },
      {
        id: 'case-10-q8',
        question: 'La PTI es un diagnóstico de:',
        options: ['Confirmación genética', 'Certeza por biopsia', 'Exclusión', 'Confirmación radiológica'],
        correctAnswer: 'Exclusión',
        explanation: 'No existe una prueba única que confirme la PTI. El diagnóstico se basa en encontrar una trombocitopenia aislada después de haber descartado otras posibles causas (fármacos, otras enfermedades autoinmunes, infecciones, neoplasias, etc.).'
      },
      {
        id: 'case-10-q9',
        question: 'La asociación con una infección viral reciente sugiere que la PTI fue desencadenada por:',
        options: ['La invasión viral directa de la médula ósea', 'Mimetismo molecular, donde anticuerpos contra el virus reaccionan de forma cruzada con las plaquetas', 'La fiebre que destruye las plaquetas', 'La tos que causa micro-hemorragias'],
        correctAnswer: 'Mimetismo molecular, donde anticuerpos contra el virus reaccionan de forma cruzada con las plaquetas',
        explanation: 'Una de las teorías principales es que el sistema inmune, al generar anticuerpos para combatir el virus, produce algunos que por azar también reconocen antígenos en la superficie de las plaquetas, desencadenando la respuesta autoinmune.'
      },
      {
        id: 'case-10-q10',
        question: 'El riesgo más grave, aunque muy raro, en un paciente con trombocitopenia tan severa es:',
        options: ['La infección', 'La anemia', 'La hemorragia intracraneal', 'La trombosis'],
        correctAnswer: 'La hemorragia intracraneal',
        explanation: 'Aunque la mayoría de los sangrados son cutáneos (petequias, hematomas), la complicación más temida de una trombocitopenia profunda es el sangrado en el sistema nervioso central, que puede ser catastrófico.'
      }
    ]
  }
];
