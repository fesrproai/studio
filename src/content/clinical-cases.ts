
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
    diagnosticInterpretation: 'Los resultados muestran una anemia microcítica (VCM bajo) e hipocrómica (HCM y CHCM bajos), con anisocitosis marcada (RDW alto). Este patrón es altamente sugestivo de anemia por deficiencia de hierro. La trombocitosis reactiva es un hallazgo común en la anemia ferropénica. La historia clínica de menorragia apoya la causa de la deficiencia de hierro. Se recomienda solicitar un perfil de hierro (ferritina, hierro sérico, TIBC) para confirmar el diagnóstico.'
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
    diagnosticInterpretation: 'El hemograma revela una pancitopenia leve (bajos eritrocitos, leucocitos y plaquetas) con una anemia macrocítica severa (VCM muy elevado). La presencia de macro-ovalocitos y neutrófilos hipersegmentados (no mostrado en tabla pero esperado en frotis) es característica de anemia megaloblástica. La combinación de anemia macrocítica y síntomas neurológicos en un paciente vegetariano estricto es altamente indicativa de deficiencia de Vitamina B12. Se deben medir los niveles de Vitamina B12 y folato sérico.'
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
    diagnosticInterpretation: 'El paciente presenta una leucocitosis marcada con neutrofilia absoluta predominante (22.500 * 0.85 = 19.125 neutrófilos/µL) y linfopenia relativa. Este patrón, conocido como "desviación a la izquierda", es la respuesta clásica a una infección bacteriana aguda. La serie roja y plaquetaria están normales. Los hallazgos del hemograma son consistentes con la neumonía bacteriana diagnosticada clínicamente. En el frotis se esperaría encontrar granulaciones tóxicas y vacuolización en los neutrófilos.'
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
    diagnosticInterpretation: 'El hemograma muestra una anemia normocítica, trombocitosis y una hiperleucocitosis severa. La fórmula diferencial revela neutrofilia con presencia de toda la gama de precursores mieloides (desviación a la izquierda hasta mielocitos), junto con basofilia y eosinofilia absolutas. La combinación de esplenomegalia, hiperleucocitosis con desviación a la izquierda y basofilia es el cuadro clásico de la Leucemia Mieloide Crónica (LMC) en fase crónica. El diagnóstico se confirma con la detección del cromosoma Filadelfia (t(9;22)) o el gen de fusión BCR-ABL1.'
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
    diagnosticInterpretation: 'El paciente presenta leucocitosis con una linfocitosis absoluta predominante. Un hallazgo clave es la presencia de un alto porcentaje de linfocitos atípicos (o reactivos), que son linfocitos T activados en respuesta a la infección viral. Hay una trombocitopenia leve, que es común en esta condición. La tríada clínica (fiebre, faringitis, adenopatías) junto con la linfocitosis atípica en el hemograma son altamente sugestivas de Mononucleosis Infecciosa, causada por el virus de Epstein-Barr (VEB). El diagnóstico se puede confirmar con pruebas serológicas (anticuerpos heterófilos o específicos para VEB).'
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
    diagnosticInterpretation: 'Este hemograma demuestra una pancitopenia severa: anemia (normocítica a macrocítica), leucopenia con neutropenia severa, y trombocitopenia profunda. El hallazgo más crítico es el recuento de reticulocitos extremadamente bajo, lo que indica un fallo en la producción de la médula ósea (anemia arregenerativa). La combinación de pancitopenia y reticulocitopenia es el sello distintivo de la Anemia Aplásica. El diagnóstico definitivo requiere una biopsia de médula ósea, que mostraría una médula hipocelular.'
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
    diagnosticInterpretation: 'El paciente presenta una poliglobulia (aumento de RBC, Hb y Hct), leucocitosis leve y trombocitosis. Este aumento de las tres series mieloides (panmielosis) es característico de una neoplasia mieloproliferativa. La combinación con síntomas de hiperviscosidad (cefalea, mareos), prurito acuagénico y eritromelalgia, junto con un nivel de EPO sérica bajo (indicando que la producción de eritrocitos es independiente de EPO), son los criterios diagnósticos clásicos para la Policitemia Vera. Se debe buscar la mutación JAK2 V617F, presente en más del 95% de los casos.'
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
    diagnosticInterpretation: 'El hemograma muestra una anemia leve (Hb 10.8) con una microcitosis y una hipocromía muy marcadas (VCM y HCM muy bajos). Un hallazgo clave es el recuento de glóbulos rojos, que está en el límite alto o incluso aumentado, y un RDW normal. Esta discordancia (muchos eritrocitos pero muy pequeños y pálidos, y de tamaño uniforme) es el patrón clásico del rasgo talasémico (generalmente beta-talasemia menor), y ayuda a diferenciarlo de la anemia ferropénica, donde el RDW suele estar alto y el recuento de GR bajo. El diagnóstico se confirma con una electroforesis de hemoglobina, que mostraría un aumento de la HbA2.'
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
    diagnosticInterpretation: 'El paciente presenta una leucocitosis a expensas de una linfocitosis absoluta marcada y persistente (35.000 * 0.80 = 28.000 linfocitos/µL). Las series roja y plaquetaria son normales en esta etapa. El frotis sanguíneo mostraría una población monótona de linfocitos pequeños y maduros, y la presencia de "sombras de Gumprecht" (restos de linfocitos frágiles). Este cuadro clínico y de laboratorio en un paciente mayor es característico de la Leucemia Linfocítica Crónica (LLC). El diagnóstico se confirma por inmunofenotipificación de los linfocitos en sangre periférica, que demostraría la clonalidad de linfocitos B (CD19+, CD5+, CD23+).'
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
    diagnosticInterpretation: 'El hemograma muestra una trombocitopenia severa y aislada, con las series roja y blanca completamente normales. En el frotis se observarían plaquetas escasas, algunas de ellas de gran tamaño (macroplaquetas), indicando una producción medular aumentada en respuesta a la destrucción periférica. La historia de una infección viral reciente seguida de la aparición de petequias y trombocitopenia aislada es el cuadro clásico de la Púrpura Trombocitopénica Inmune (PTI) aguda de la infancia. Es un diagnóstico de exclusión, pero el cuadro clínico y de laboratorio es altamente sugestivo.'
  }
];
