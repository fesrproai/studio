export interface GlossaryTerm {
  id: string;
  term: string;
  definition: string;
}

export const glossaryTermsData: GlossaryTerm[] = [
  {
    id: "anemia",
    term: "Anemia",
    definition: "<u>Disminución</u> de la concentración de <strong>hemoglobina</strong> en sangre por debajo de los límites normales para la edad y sexo del individuo. Puede deberse a pérdida de sangre, disminución de la producción de glóbulos rojos o aumento de su destrucción.",
  },
  {
    id: "hematocrito",
    term: "Hematocrito (Hct)",
    definition: "Porcentaje del <u>volumen total</u> de sangre ocupado por los <strong>glóbulos rojos</strong>. Se expresa como porcentaje (%) o fracción decimal.",
  },
  {
    id: "hemoglobina",
    term: "Hemoglobina (Hgb)",
    definition: "<strong>Proteína</strong> contenida en los glóbulos rojos que transporta <u>oxígeno</u> desde los pulmones a los tejidos y dióxido de carbono desde los tejidos a los pulmones. Se mide en gramos por decilitro (g/dL).",
  },
  {
    id: "leucocitosis",
    term: "Leucocitosis",
    definition: "Aumento del <u>número total</u> de <strong>leucocitos</strong> (glóbulos blancos) en sangre por encima de los valores de referencia. Puede indicar infección, inflamación, estrés o leucemia.",
  },
  {
    id: "trombocitopenia",
    term: "Trombocitopenia",
    definition: "<u>Disminución</u> del número de <strong>plaquetas</strong> en sangre por debajo de los valores de referencia. Puede aumentar el riesgo de sangrado.",
  },
  {
    id: "vcm",
    term: "Volumen Corpuscular Medio (VCM)",
    definition: "<u>Índice eritrocitario</u> que mide el <strong>tamaño promedio</strong> de los glóbulos rojos. Se expresa en femtolitros (fL). Ayuda a clasificar las anemias (microcítica, normocítica, macrocítica).",
  },
  {
    id: "vhs",
    term: "Velocidad de Eritrosedimentación (VHS)",
    definition: "<u>Prueba inespecífica</u> que mide la velocidad a la que los <strong>glóbulos rojos</strong> sedimentan en un tubo de ensayo en una hora. Aumenta en procesos inflamatorios, infecciosos o neoplásicos.",
  },
  // Add more terms for a comprehensive glossary
];
