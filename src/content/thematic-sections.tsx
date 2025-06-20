
import type { ReactNode } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertTriangle, Info, Syringe, TestTubeDiagonal, Dna } from 'lucide-react';

export interface ThematicSection {
  id: string;
  title: string;
  emoji: string;
  content: () => ReactNode;
}

const commonTextStyle = "mb-4 text-base leading-relaxed";
const listItemStyle = "mb-2 ml-6 list-disc";
const subHeadingStyle = "text-xl font-semibold mt-6 mb-3 font-headline text-primary";

export const thematicSectionsData: ThematicSection[] = [
  {
    id: "bioseguridad",
    title: "Bioseguridad en el laboratorio",
    emoji: "🧼",
    content: () => (
      <Card className="w-full shadow-lg">
        <CardHeader>
          <CardTitle className="text-3xl font-bold text-primary flex items-center">
            <span className="text-4xl mr-3">🧼</span> Bioseguridad en el Laboratorio
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className={commonTextStyle}>
            La bioseguridad en el laboratorio de hematología es fundamental para proteger al personal,
            el ambiente y la comunidad de posibles riesgos biológicos. Implica un conjunto de medidas
            preventivas destinadas a minimizar la exposición a agentes infecciosos.
          </p>
          <Image src="https://placehold.co/600x400.png" alt="Laboratorio de Bioseguridad" width={600} height={400} className="rounded-md shadow-md mx-auto" data-ai-hint="laboratory safety" />
          
          <h3 className={subHeadingStyle}>Principios Clave de Bioseguridad</h3>
          <ul className="space-y-2">
            <li className={listItemStyle}><strong>Uso de Equipo de Protección Personal (EPP):</strong> Guantes, batas, mascarillas y protectores faciales son esenciales.</li>
            <li className={listItemStyle}><strong>Buenas Prácticas de Laboratorio:</strong> No comer, beber, fumar ni aplicar cosméticos en el área de trabajo. Lavado de manos frecuente.</li>
            <li className={listItemStyle}><strong>Manejo Seguro de Muestras:</strong> Considerar todas las muestras como potencialmente infecciosas.</li>
            <li className={listItemStyle}><strong>Descontaminación y Eliminación de Residuos:</strong> Procedimientos adecuados para la esterilización y eliminación de material contaminado.</li>
          </ul>

          <Alert variant="default" className="bg-accent/20 border-accent">
            <Info className="h-5 w-5 text-accent-foreground" />
            <AlertTitle className="font-headline text-accent-foreground">Recuerda Siempre</AlertTitle>
            <AlertDescription className="text-accent-foreground/90">
              La bioseguridad es una responsabilidad compartida. Sigue los protocolos establecidos en todo momento.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    ),
  },
  {
    id: "conducta-accidentes",
    title: "Conducta frente a accidentes",
    emoji: "🚨",
    content: () => (
      <Card className="w-full shadow-lg">
        <CardHeader>
          <CardTitle className="text-3xl font-bold text-primary flex items-center">
             <span className="text-4xl mr-3">🚨</span> Conducta Frente a Accidentes
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className={commonTextStyle}>
            Actuar de manera rápida y eficiente ante un accidente en el laboratorio puede minimizar
            sus consecuencias. Es vital conocer los protocolos de emergencia.
          </p>
          <Image src="https://placehold.co/600x300.png" alt="Protocolo de Emergencia" width={600} height={300} className="rounded-md shadow-md mx-auto" data-ai-hint="emergency response" />
          <h3 className={subHeadingStyle}>Pasos Generales a Seguir</h3>
           <ul className="space-y-2">
            <li className={listItemStyle}><strong>Mantener la Calma:</strong> Evaluar la situación sin pánico.</li>
            <li className={listItemStyle}><strong>Protegerse y Proteger a Otros:</strong> Asegurar el área si es necesario.</li>
            <li className={listItemStyle}><strong>Prestar Primeros Auxilios:</strong> Si hay heridos, aplicar conocimientos básicos mientras llega ayuda especializada.</li>
            <li className={listItemStyle}><strong>Notificar:</strong> Informar inmediatamente al supervisor o responsable de seguridad.</li>
            <li className={listItemStyle}><strong>Documentar:</strong> Registrar el incidente detalladamente.</li>
          </ul>
          <Alert variant="destructive">
            <AlertTriangle className="h-5 w-5" />
            <AlertTitle className="font-headline">¡Atención!</AlertTitle>
            <AlertDescription>
              En caso de exposición a material biológico (pinchazo, salpicadura), lava la zona afectada abundantemente con agua y jabón y sigue el protocolo específico de tu institución.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    ),
  },
  {
    id: "hemograma",
    title: "Hemograma",
    emoji: "🩸",
    content: () => (
      <Card className="w-full shadow-lg">
        <CardHeader>
          <CardTitle className="text-3xl font-bold text-primary flex items-center">
            <span className="text-4xl mr-3">🩸</span> Hemograma (CBC)
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className={commonTextStyle}>
            El hemograma, también conocido como Conteo Sanguíneo Completo (CSC) o Biometría Hemática, es uno de los análisis de sangre más solicitados. Proporciona información cuantitativa y cualitativa sobre los tres principales tipos de células sanguíneas: glóbulos rojos, glóbulos blancos y plaquetas.
          </p>
          <Image src="https://placehold.co/600x350.png" alt="Componentes del Hemograma" width={600} height={350} className="rounded-md shadow-md mx-auto" data-ai-hint="blood cells" />
          <h3 className={subHeadingStyle}>Componentes Principales del Hemograma</h3>
          <ul className="space-y-2">
            <li className={listItemStyle}><strong>Serie Roja (Eritrocitos):</strong>
              <ul className="list-disc ml-6 space-y-1 mt-1">
                <li>Recuento de glóbulos rojos (RBC)</li>
                <li>Hemoglobina (HGB)</li>
                <li>Hematocrito (HCT)</li>
                <li>Índices eritrocitarios: VCM, HCM, CHCM, ADE/RDW</li>
              </ul>
            </li>
            <li className={listItemStyle}><strong>Serie Blanca (Leucocitos):</strong>
              <ul className="list-disc ml-6 space-y-1 mt-1">
                <li>Recuento total de glóbulos blancos (WBC)</li>
                <li>Fórmula leucocitaria (recuento diferencial): Neutrófilos, Linfocitos, Monocitos, Eosinófilos, Basófilos.</li>
              </ul>
            </li>
            <li className={listItemStyle}><strong>Serie Plaquetaria:</strong>
              <ul className="list-disc ml-6 space-y-1 mt-1">
                <li>Recuento de plaquetas (PLT)</li>
                <li>Volumen Plaquetario Medio (VPM) - opcional</li>
              </ul>
            </li>
          </ul>
          <h3 className={subHeadingStyle}>Intervalos de Referencia y Valores Críticos</h3>
          <p className={commonTextStyle}>
            Los intervalos de referencia pueden variar ligeramente entre laboratorios, edad y sexo. Los valores críticos son aquellos que representan un riesgo inmediato para la vida del paciente y requieren notificación urgente.
          </p>
          <Alert variant="default" className="bg-secondary border-secondary-foreground/30">
            <Info className="h-5 w-5 text-secondary-foreground" />
            <AlertTitle className="font-headline text-secondary-foreground">Importante</AlertTitle>
            <AlertDescription className="text-secondary-foreground/90">
              La interpretación del hemograma siempre debe realizarse en el contexto clínico del paciente. Un valor aislado no define un diagnóstico.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    ),
  },
  {
    id: "hematopoyesis",
    title: "Hematopoyesis",
    emoji: "🧬",
    content: () => (
      <Card className="w-full shadow-lg">
        <CardHeader>
          <CardTitle className="text-3xl font-bold text-primary flex items-center">
            <Dna className="text-4xl mr-3" /> Hematopoyesis
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className={commonTextStyle}>
            La hematopoyesis es el proceso continuo de formación, desarrollo y maduración de todas las células sanguíneas a partir de una célula madre hematopoyética pluripotencial.
          </p>
          <Image src="https://placehold.co/600x400.png" alt="Proceso de Hematopoyesis" width={600} height={400} className="rounded-md shadow-md mx-auto" data-ai-hint="hematopoiesis cell diagram" />
          <h3 className={subHeadingStyle}>Sitios de Hematopoyesis</h3>
          <ul className="space-y-2">
            <li className={listItemStyle}><strong>Vida Fetal:</strong> Saco vitelino, hígado, bazo, médula ósea.</li>
            <li className={listItemStyle}><strong>Postnatal:</strong> Principalmente en la médula ósea de huesos planos (cráneo, vértebras, esternón, costillas, pelvis) y epífisis de huesos largos.</li>
          </ul>
          <h3 className={subHeadingStyle}>Líneas Celulares Principales</h3>
          <ul className="space-y-2">
            <li className={listItemStyle}><strong>Línea Mieloide:</strong> Origina eritrocitos, plaquetas, granulocitos (neutrófilos, eosinófilos, basófilos) y monocitos.</li>
            <li className={listItemStyle}><strong>Línea Linfoide:</strong> Origina linfocitos B, linfocitos T y células Natural Killer (NK).</li>
          </ul>
           <Alert variant="default" className="bg-accent/20 border-accent">
            <Info className="h-5 w-5 text-accent-foreground" />
            <AlertTitle className="font-headline text-accent-foreground">Regulación</AlertTitle>
            <AlertDescription className="text-accent-foreground/90">
              La hematopoyesis está finamente regulada por factores de crecimiento hematopoyéticos (citoquinas) como la eritropoyetina (EPO), trombopoyetina (TPO) y factores estimulantes de colonias (CSF).
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    ),
  },
  {
    id: "toma-muestras",
    title: "Toma de Muestras Sanguíneas",
    emoji: "💉",
    content: () => (
      <Card className="w-full shadow-lg">
        <CardHeader>
          <CardTitle className="text-3xl font-bold text-primary flex items-center">
            <Syringe className="text-4xl mr-3" /> Toma de Muestras Sanguíneas
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className={commonTextStyle}>
            La obtención de una muestra de sangre de calidad es el primer paso crítico para la precisión de los análisis hematológicos. Existen diferentes técnicas y consideraciones según el tipo de muestra requerida.
          </p>
          <Image src="https://placehold.co/600x350.png" alt="Toma de Muestra Sanguínea" width={600} height={350} className="rounded-md shadow-md mx-auto" data-ai-hint="blood collection phlebotomy" />
          <h3 className={subHeadingStyle}>Tipos de Muestras</h3>
          <ul className="space-y-2">
            <li className={listItemStyle}><strong>Sangre Venosa:</strong> Obtenida por venopunción, es la más común para la mayoría de los análisis hematológicos.</li>
            <li className={listItemStyle}><strong>Sangre Capilar:</strong> Obtenida por punción cutánea (dedo, talón en neonatos), útil para pruebas rápidas o cuando la venopunción es difícil.</li>
            <li className={listItemStyle}><strong>Sangre Arterial:</strong> Menos común en hematología rutinaria, principalmente para gases sanguíneos.</li>
          </ul>
          <h3 className={subHeadingStyle}>Consideraciones Importantes</h3>
          <ul className="space-y-2">
            <li className={listItemStyle}>Correcta identificación del paciente.</li>
            <li className={listItemStyle}>Selección adecuada del sitio de punción.</li>
            <li className={listItemStyle}>Uso del anticoagulante correcto según la prueba.</li>
            <li className={listItemStyle}>Orden de llenado de los tubos para evitar contaminación cruzada de aditivos.</li>
            <li className={listItemStyle}>Mezcla suave pero adecuada de los tubos con anticoagulante.</li>
            <li className={listItemStyle}>Evitar hemólisis de la muestra.</li>
          </ul>
          <Alert variant="destructive">
            <AlertTriangle className="h-5 w-5" />
            <AlertTitle className="font-headline">Errores Preanalíticos</AlertTitle>
            <AlertDescription>
              La mayoría de los errores en el laboratorio ocurren en la fase preanalítica (toma y manejo de muestra). Una técnica incorrecta puede invalidar los resultados.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    ),
  },
  {
    id: "anticoagulantes",
    title: "Anticoagulantes en Hematología",
    emoji: "🧪",
    content: () => (
      <Card className="w-full shadow-lg">
        <CardHeader>
          <CardTitle className="text-3xl font-bold text-primary flex items-center">
            <TestTubeDiagonal className="text-4xl mr-3" /> Anticoagulantes en Hematología
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className={commonTextStyle}>
            Los anticoagulantes son sustancias que impiden la coagulación de la sangre, permitiendo que se mantenga en estado líquido para su análisis. La elección del anticoagulante es crucial y depende de las pruebas a realizar.
          </p>
          <Image src="https://placehold.co/600x300.png" alt="Tubos con Anticoagulantes" width={600} height={300} className="rounded-md shadow-md mx-auto" data-ai-hint="blood collection tubes colors" />
          <h3 className={subHeadingStyle}>Principales Anticoagulantes</h3>
          <ul className="space-y-3">
            <li className={listItemStyle}>
              <strong>EDTA (Ácido Etilendiaminotetraacético):</strong>
              <ul className="list-disc ml-6 mt-1 text-sm">
                <li>Mecanismo: Quelante de calcio (Ca<sup>2+</sup>).</li>
                <li>Uso principal: Hemograma, frotis sanguíneo, estudios de morfología celular. Preserva bien la morfología celular.</li>
                <li>Tubo: Tapa lila/morada.</li>
              </ul>
            </li>
            <li className={listItemStyle}>
              <strong>Citrato de Sodio:</strong>
              <ul className="list-disc ml-6 mt-1 text-sm">
                <li>Mecanismo: Quelante de calcio (Ca<sup>2+</sup>), de forma reversible.</li>
                <li>Uso principal: Pruebas de coagulación (TP, TTPa, fibrinógeno), velocidad de eritrosedimentación (VHS).</li>
                <li>Proporción crítica sangre/anticoagulante (generalmente 9:1).</li>
                <li>Tubo: Tapa celeste.</li>
              </ul>
            </li>
            <li className={listItemStyle}>
              <strong>Heparina (de Litio, Sodio o Amonio):</strong>
              <ul className="list-disc ml-6 mt-1 text-sm">
                <li>Mecanismo: Potencia la acción de la antitrombina III, inhibiendo la trombina y el factor Xa.</li>
                <li>Uso principal: Química sanguínea, algunas pruebas especiales. No es ideal para frotis (causa fondo azulado y agregación plaquetaria).</li>
                <li>Tubo: Tapa verde.</li>
              </ul>
            </li>
          </ul>
           <Alert variant="default" className="bg-accent/20 border-accent">
            <Info className="h-5 w-5 text-accent-foreground" />
            <AlertTitle className="font-headline text-accent-foreground">Proporción Correcta</AlertTitle>
            <AlertDescription className="text-accent-foreground/90">
             Es fundamental respetar la proporción de sangre y anticoagulante indicada para cada tubo, ya que un exceso o defecto de anticoagulante puede alterar significativamente los resultados.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    ),
  },
  {
    id: "frotis-morfologia",
    title: "Frotis y morfología celular",
    emoji: "🧫",
    content: () => (
      <Card className="w-full shadow-lg">
        <CardHeader>
          <CardTitle className="text-3xl font-bold text-primary flex items-center">
            <span className="text-4xl mr-3">🧫</span> Frotis y Morfología Celular
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className={commonTextStyle}>
            El frotis sanguíneo permite la observación microscópica de las células sanguíneas, evaluando su morfología y detectando anomalías. Es una herramienta diagnóstica fundamental en hematología.
          </p>
          <Image src="https://placehold.co/600x400.png" alt="Frotis sanguíneo al microscopio" width={600} height={400} className="rounded-md shadow-md mx-auto" data-ai-hint="blood smear microscope cells" />
          <h3 className={subHeadingStyle}>Preparación del Frotis</h3>
           <ul className="space-y-2">
            <li className={listItemStyle}>Colocar una gota de sangre (preferiblemente de EDTA) en un extremo de un portaobjetos limpio.</li>
            <li className={listItemStyle}>Utilizar otro portaobjetos (extensor) en un ángulo de 30-45° para extender la gota de sangre de manera uniforme.</li>
            <li className={listItemStyle}>El frotis debe tener una cabeza, cuerpo y cola (zona de lectura).</li>
            <li className={listItemStyle}>Secar al aire rápidamente y luego teñir (comúnmente con tinción de Wright o Giemsa).</li>
          </ul>
          <h3 className={subHeadingStyle}>Componentes Evaluados</h3>
           <ul className="space-y-2">
            <li className={listItemStyle}><strong>Eritrocitos:</strong> Evaluar tamaño (normocitosis, microcitosis, macrocitosis), forma (poiquilocitosis: drepanocitos, eliptocitos, etc.), coloración (normocromía, hipocromía), presencia de inclusiones (cuerpos de Howell-Jolly, punteado basófilo, etc.).</li>
            <li className={listItemStyle}><strong>Leucocitos:</strong> Realizar recuento diferencial, evaluar madurez, segmentación nuclear, características del citoplasma (granulaciones, vacuolas), presencia de inclusiones. Identificar blastos u otras células anormales.</li>
            <li className={listItemStyle}><strong>Plaquetas:</strong> Estimar su número, evaluar tamaño (macroplaquetas), granularidad y presencia de agregados.</li>
          </ul>
        </CardContent>
      </Card>
    )
  },
  {
    id: "pruebas-coagulacion",
    title: "Pruebas de coagulación",
    emoji: "🧪",
    content: () => (
      <Card className="w-full shadow-lg">
        <CardHeader>
          <CardTitle className="text-3xl font-bold text-primary flex items-center">
            <span className="text-4xl mr-3">🧪</span> Pruebas de Coagulación
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className={commonTextStyle}>
            Las pruebas de coagulación evalúan la capacidad de la sangre para formar coágulos (hemostasia). Son esenciales en el diagnóstico de trastornos hemorrágicos (ej. hemofilia) y trombóticos (ej. trombofilia), así como en el monitoreo de terapia anticoagulante.
          </p>
          <Image src="https://placehold.co/600x300.png" alt="Pruebas de Coagulación en laboratorio" width={600} height={300} className="rounded-md shadow-md mx-auto" data-ai-hint="coagulation test lab" />
          <h3 className={subHeadingStyle}>Pruebas Comunes y Vías Evaluadas</h3>
           <ul className="space-y-2">
            <li className={listItemStyle}><strong>Tiempo de Protrombina (TP):</strong> Evalúa la vía extrínseca (Factor VII) y la vía común (Factores X, V, II y Fibrinógeno). Se reporta en segundos y como INR.</li>
            <li className={listItemStyle}><strong>INR (International Normalized Ratio):</strong> Estandariza los resultados del TP, crucial para el monitoreo de anticoagulantes orales como la warfarina.</li>
            <li className={listItemStyle}><strong>Tiempo de Tromboplastina Parcial Activada (TTPa o KPTT):</strong> Evalúa la vía intrínseca (Factores XII, XI, IX, VIII) y la vía común. Se utiliza para monitorear la terapia con heparina no fraccionada.</li>
            <li className={listItemStyle}><strong>Tiempo de Trombina (TT):</strong> Mide el tiempo que tarda el plasma en coagular después de añadir trombina. Evalúa la conversión de fibrinógeno a fibrina.</li>
            <li className={listItemStyle}><strong>Fibrinógeno:</strong> Mide la cantidad de fibrinógeno funcional en plasma.</li>
            <li className={listItemStyle}><strong>Dímero-D:</strong> Producto de degradación de la fibrina, elevado en condiciones de trombosis activa (ej. TVP, TEP, CID).</li>
          </ul>
        </CardContent>
      </Card>
    )
  }
];

// Ensure thematicSectionsData has at least 15 items, adding more placeholders if needed for future expansion.
const requiredPlaceholders = 15 - thematicSectionsData.length;
if (requiredPlaceholders > 0) {
  for (let i = 0; i < requiredPlaceholders; i++) {
    const sectionId = `placeholder-section-${i + 1}`;
    thematicSectionsData.push({
      id: sectionId,
      title: `Tema Placeholder ${i + 1}`,
      emoji: "🚧",
      content: () => (
        <Card className="w-full shadow-lg">
          <CardHeader>
            <CardTitle className="text-3xl font-bold text-primary flex items-center">
              <span className="text-4xl mr-3">🚧</span> Tema Placeholder {i + 1}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className={commonTextStyle}>
              Contenido para esta sección está en desarrollo. ¡Vuelve pronto!
            </p>
            <Image src="https://placehold.co/600x300.png" alt="Contenido en desarrollo" width={600} height={300} className="rounded-md shadow-md mx-auto" data-ai-hint="under construction placeholder" />
          </CardContent>
        </Card>
      ),
    });
  }
}
