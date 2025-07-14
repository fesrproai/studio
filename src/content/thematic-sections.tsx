
import type { ReactNode } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { AlertTriangle, Info, Syringe, TestTubeDiagonal, Dna, Microscope, Layers, Beaker, Calculator, ScanSearch, AlignVerticalSpaceAround, UsersRound, CircuitBoard, Gauge, ShieldCheck, Droplet, ThermometerSnowflake, ListChecks, Cog, BellRing, BarChart3, BrainCircuit, Printer } from 'lucide-react';
import { DifferentialCounter } from '@/components/hematogo/differential-counter';
import { AIImage } from '@/components/hematogo/ai-image';

export interface ThematicSection {
  id: string;
  title: string;
  emoji: string; // Emoji can be kept for quick visual cue, icon is primary
  content: () => ReactNode;
}

const commonTextStyle = "mb-4 text-base leading-relaxed";
const listItemStyle = "mb-2 ml-6 list-disc";
const subHeadingStyle = "text-xl font-semibold mt-6 mb-3 font-headline text-primary";
const subSubHeadingStyle = "text-lg font-semibold mt-4 mb-2 font-headline text-primary/90";

export const thematicSectionsData: ThematicSection[] = [
  // 1. Fundamentos y Seguridad
  {
    id: "bioseguridad",
    title: "Bioseguridad en el laboratorio",
    emoji: "🧼",
    content: () => (
      <Card className="w-full shadow-lg">
        <CardHeader>
          <CardTitle className="text-3xl font-bold text-primary flex items-center">
            <ShieldCheck className="text-4xl mr-3" /> Bioseguridad en el Laboratorio
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className={commonTextStyle}>
            La bioseguridad en el laboratorio de hematología es fundamental para proteger al personal,
            el ambiente y la comunidad de posibles riesgos biológicos. Implica un conjunto de medidas
            preventivas destinadas a minimizar la exposición a agentes infecciosos.
          </p>
          <AIImage 
            className="rounded-md shadow-md mx-auto" 
            alt="Laboratorio de Bioseguridad" 
            dataAiHint="laboratory safety" 
            width={700} 
            height={350} 
          />
          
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
             <AlertTriangle className="text-4xl mr-3" /> Conducta Frente a Accidentes
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className={commonTextStyle}>
            Actuar de manera rápida y eficiente ante un accidente en el laboratorio puede minimizar
            sus consecuencias. Es vital conocer los protocolos de emergencia.
          </p>
          <AIImage 
            className="rounded-md shadow-md mx-auto" 
            alt="Protocolo de Emergencia" 
            dataAiHint="emergency response" 
            width={600} 
            height={300} 
          />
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
  // 2. La Sangre y su Origen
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
          <AIImage 
            className="rounded-md shadow-md mx-auto" 
            alt="Proceso de Hematopoyesis" 
            dataAiHint="hematopoiesis cell diagram" 
            width={600} 
            height={400} 
          />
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
  // 3. Obtención y Manejo de Muestras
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
          <AIImage 
            className="rounded-md shadow-md mx-auto" 
            alt="Toma de Muestra Sanguínea" 
            dataAiHint="blood collection phlebotomy" 
            width={600} 
            height={350} 
          />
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
          <AIImage 
            className="rounded-md shadow-md mx-auto" 
            alt="Tubos con Anticoagulantes" 
            dataAiHint="blood collection tubes colors" 
            width={600} 
            height={300} 
          />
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
    id: "estabilidad-muestras",
    title: "Estabilidad de las Muestras",
    emoji: "❄️",
    content: () => (
      <Card className="w-full shadow-lg">
        <CardHeader>
          <CardTitle className="text-3xl font-bold text-primary flex items-center">
            <ThermometerSnowflake className="text-4xl mr-3" /> Estabilidad de las Muestras y Tiempos de Conservación
          </CardTitle>
          <CardDescription>
            Tabla 1. Tiempo de conservación máximo de la muestra de acuerdo a la temperatura, anticoagulante y tipo de prueba.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="font-semibold">Prueba</TableHead>
                  <TableHead className="font-semibold">Tiempo de Estabilidad</TableHead>
                  <TableHead className="font-semibold">Temperatura</TableHead>
                  <TableHead className="font-semibold">Anticoagulante</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell rowSpan={2} className="align-middle">Recuento de Eritrocitos</TableCell>
                  <TableCell>24 horas</TableCell>
                  <TableCell>4°C</TableCell>
                  <TableCell rowSpan={2} className="align-middle">EDTA</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>24 horas</TableCell>
                  <TableCell>25°C</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell rowSpan={2} className="align-middle">Hemoglobina</TableCell>
                  <TableCell>24 horas</TableCell>
                  <TableCell>4°C</TableCell>
                  <TableCell rowSpan={2} className="align-middle">EDTA</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>24 horas</TableCell>
                  <TableCell>25°C</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell rowSpan={2} className="align-middle">Hematocrito</TableCell>
                  <TableCell>48 horas</TableCell>
                  <TableCell>4°C</TableCell>
                  <TableCell rowSpan={2} className="align-middle">EDTA</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>24 horas</TableCell>
                  <TableCell>25°C</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell rowSpan={2} className="align-middle">Índices eritrocitarios</TableCell>
                  <TableCell>24 horas</TableCell>
                  <TableCell>4°C</TableCell>
                  <TableCell rowSpan={2} className="align-middle">EDTA</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>8 horas</TableCell>
                  <TableCell>25°C</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell rowSpan={2} className="align-middle">Recuento de leucocitos</TableCell>
                  <TableCell>24 horas</TableCell>
                  <TableCell>4°C</TableCell>
                  <TableCell rowSpan={2} className="align-middle">EDTA</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>8 horas</TableCell>
                  <TableCell>25°C</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell rowSpan={2} className="align-middle">Fórmula leucocitaria</TableCell>
                  <TableCell>12 horas</TableCell>
                  <TableCell>4°C</TableCell>
                  <TableCell rowSpan={2} className="align-middle">EDTA</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>4 horas</TableCell>
                  <TableCell>25°C</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell rowSpan={2} className="align-middle">Recuento de Eosinófilos</TableCell>
                  <TableCell>4 horas</TableCell>
                  <TableCell>4°C</TableCell>
                  <TableCell rowSpan={2} className="align-middle">EDTA</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>2 horas</TableCell>
                  <TableCell>25°C</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell rowSpan={2} className="align-middle">Recuento de plaquetas</TableCell>
                  <TableCell>5 horas</TableCell>
                  <TableCell>4°C</TableCell>
                  <TableCell rowSpan={2} className="align-middle">EDTA</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>8 horas</TableCell>
                  <TableCell>25°C</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell rowSpan={2} className="align-middle">Recuento de Reticulocitos</TableCell>
                  <TableCell>48 hrs</TableCell>
                  <TableCell>4°C</TableCell>
                  <TableCell rowSpan={2} className="align-middle">EDTA</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>24 hrs</TableCell>
                  <TableCell>25°C</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>VHS</TableCell>
                  <TableCell>4-5 horas</TableCell>
                  <TableCell>25°C</TableCell>
                  <TableCell>Citrato</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Resistencia osmótica</TableCell>
                  <TableCell>2 hora</TableCell>
                  <TableCell>25°C</TableCell>
                  <TableCell>Heparina</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
          <Alert variant="default" className="mt-6 bg-accent/10 border-accent/30">
            <Info className="h-5 w-5 text-accent" />
            <AlertTitle className="font-headline text-accent">Nota Importante</AlertTitle>
            <AlertDescription className="text-accent/90">
              Estos son tiempos máximos de conservación. Siempre es preferible procesar las muestras lo antes posible para asegurar la integridad y la precisión de los resultados. Consulte las guías específicas de su laboratorio y los insertos de los reactivos.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    ),
  },
  // 4. Componentes y Pruebas del Hemograma
  {
    id: "hemograma",
    title: "Hemograma",
    emoji: "🩸",
    content: () => (
      <Card className="w-full shadow-lg">
        <CardHeader>
          <CardTitle className="text-3xl font-bold text-primary flex items-center">
            <Droplet className="text-4xl mr-3" /> Hemograma (CBC)
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className={commonTextStyle}>
            El hemograma, también conocido como Conteo Sanguíneo Completo (CSC) o Biometría Hemática, es uno de los análisis de sangre más solicitados. Proporciona información cuantitativa y cualitativa sobre los tres principales tipos de células sanguíneas: glóbulos rojos, glóbulos blancos y plaquetas.
          </p>
          <AIImage 
            className="rounded-md shadow-md mx-auto" 
            alt="Componentes del Hemograma" 
            dataAiHint="blood cells diagram" 
            width={600} 
            height={350} 
          />
          <h3 className={subHeadingStyle}>Componentes Principales del Hemograma</h3>
          <ul className="space-y-2">
            <li className={listItemStyle}><strong>Serie Roja (Eritrocitos):</strong>
              <ul className="list-disc ml-6 space-y-1 mt-1">
                <li>Recuento de glóbulos rojos (RBC)</li>
                <li>Hemoglobina (HGB)</li>
                <li>Hematocrito (HCT)</li>
                <li>Índices eritrocitarios: VCM, HCM, CHCM, ADE/RDW (Amplitud de Distribución Eritrocitaria)</li>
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
          
          <h3 className={subHeadingStyle}>Intervalos de Referencia de Parámetros Hematológicos</h3>
          <p className={commonTextStyle}>
            Los valores de referencia son cruciales para interpretar los resultados del hemograma. Pueden variar según la edad, el sexo y el laboratorio. A continuación, se presentan rangos generales:
          </p>

          <div className="overflow-x-auto rounded-md border mb-6">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="font-semibold text-center" colSpan={4}>Serie Roja</TableHead>
                </TableRow>
                <TableRow>
                  <TableHead className="font-medium">Grupo Etario</TableHead>
                  <TableHead className="font-medium">Rec. Glóbulos Rojos (x 10⁶/µL)</TableHead>
                  <TableHead className="font-medium">Hematocrito (%)</TableHead>
                  <TableHead className="font-medium">Hemoglobina (g/dL)</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow><TableCell>Recién Nacido</TableCell><TableCell>4.3 – 6.3</TableCell><TableCell>45 – 67</TableCell><TableCell>15.2 – 23.6</TableCell></TableRow>
                <TableRow><TableCell>1 mes a 12 meses</TableCell><TableCell>3.1 – 5.1</TableCell><TableCell>31 – 43</TableCell><TableCell>10.5 – 12.9</TableCell></TableRow>
                <TableRow><TableCell>1 año a 4 años</TableCell><TableCell>3.6 – 5.2</TableCell><TableCell>35 – 43</TableCell><TableCell>10.8 – 12.8</TableCell></TableRow>
                <TableRow><TableCell>5 años a 16 años</TableCell><TableCell>3.7 – 5.7</TableCell><TableCell>31 – 43</TableCell><TableCell>10.7 – 14.7</TableCell></TableRow>
                <TableRow><TableCell>Adultos Hombres</TableCell><TableCell>4.5 – 5.9</TableCell><TableCell>40 – 50</TableCell><TableCell>13.0 – 17.5</TableCell></TableRow>
                <TableRow><TableCell>Adultos Mujeres</TableCell><TableCell>4.1 – 5.1</TableCell><TableCell>36 – 46</TableCell><TableCell>12.0 – 15.0</TableCell></TableRow>
              </TableBody>
            </Table>
          </div>

          <div className="overflow-x-auto rounded-md border mb-6">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="font-semibold text-center" colSpan={4}>Índices Eritrocitarios</TableHead>
                </TableRow>
                <TableRow>
                  <TableHead className="font-medium">Grupo Etario</TableHead>
                  <TableHead className="font-medium">VCM (fL)</TableHead>
                  <TableHead className="font-medium">HCM (pg)</TableHead>
                  <TableHead className="font-medium">CHCM (g/dL)</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow><TableCell>Recién nacido</TableCell><TableCell>95 – 121</TableCell><TableCell>33 – 41</TableCell><TableCell>32 – 36</TableCell></TableRow>
                <TableRow><TableCell>1 mes a 12 meses</TableCell><TableCell>73 – 101</TableCell><TableCell>21 – 33</TableCell><TableCell>32 – 36</TableCell></TableRow>
                <TableRow><TableCell>1 año a 4 años</TableCell><TableCell>75 – 87</TableCell><TableCell>22 – 33</TableCell><TableCell>32 – 36</TableCell></TableRow>
                <TableRow><TableCell>5 años a 16 años</TableCell><TableCell>78 – 93</TableCell><TableCell>23 – 34</TableCell><TableCell>32 – 36</TableCell></TableRow>
                <TableRow><TableCell>Adultos</TableCell><TableCell>82 – 96</TableCell><TableCell>28 – 33</TableCell><TableCell>32 – 36</TableCell></TableRow>
                 <TableRow><TableCell colSpan={4} className="text-center"><strong>RDW (Amplitud de Distribución Eritrocitaria):</strong> 12 - 14 %; 39 - 46 fL (DE)</TableCell></TableRow>
              </TableBody>
            </Table>
          </div>

          <div className="overflow-x-auto rounded-md border mb-6">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="font-semibold text-center" colSpan={5}>Reticulocitos</TableHead>
                </TableRow>
                <TableRow>
                  <TableHead className="font-medium">Grupo Etario</TableHead>
                  <TableHead className="font-medium">Relativo (%)</TableHead>
                  <TableHead className="font-medium">Absoluto (/µL)</TableHead>
                  <TableHead className="font-medium">Corregido (%)</TableHead>
                  <TableHead className="font-medium">IPR</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow><TableCell>Recién Nacido</TableCell><TableCell>3 – 6</TableCell><TableCell>110.000 – 330.000</TableCell><TableCell>N/A</TableCell><TableCell>N/A</TableCell></TableRow>
                <TableRow><TableCell>Adultos</TableCell><TableCell>0.5 – 2.0</TableCell><TableCell>50.000 – 100.000</TableCell><TableCell>0.5 – 1.5</TableCell><TableCell>2 – 3</TableCell></TableRow>
              </TableBody>
            </Table>
          </div>
          
          <div className="overflow-x-auto rounded-md border mb-6">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="font-semibold text-center" colSpan={2}>Recuento de Glóbulos Blancos</TableHead>
                </TableRow>
                <TableRow>
                  <TableHead className="font-medium">Grupo Etario</TableHead>
                  <TableHead className="font-medium">Glóbulos Blancos (x 10³/µL)</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow><TableCell>Recién Nacido</TableCell><TableCell>9 – 35</TableCell></TableRow>
                <TableRow><TableCell>1 a 12 meses</TableCell><TableCell>6 – 17.5</TableCell></TableRow>
                <TableRow><TableCell>1 a 4 años</TableCell><TableCell>5.5 – 15.5</TableCell></TableRow>
                <TableRow><TableCell>5 a 16 años</TableCell><TableCell>4.5 – 13.5</TableCell></TableRow>
                <TableRow><TableCell>Adultos</TableCell><TableCell>4.4 – 11.3</TableCell></TableRow>
              </TableBody>
            </Table>
          </div>

          <Alert variant="default" className="bg-secondary border-secondary-foreground/30 mt-8">
            <Info className="h-5 w-5 text-secondary-foreground" />
            <AlertTitle className="font-headline text-secondary-foreground">Importante</AlertTitle>
            <AlertDescription className="text-secondary-foreground/90">
              La interpretación del hemograma siempre debe realizarse en el contexto clínico del paciente. Un valor aislado no define un diagnóstico. Consulte siempre los rangos de referencia específicos de su laboratorio.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    ),
  },
  {
    id: "determinacion-hematocrito",
    title: "Determinación de Hematocrito",
    emoji: "📊",
    content: () => (
      <Card className="w-full shadow-lg">
        <CardHeader>
          <CardTitle className="text-3xl font-bold text-primary flex items-center">
            <Layers className="text-4xl mr-3" /> Determinación de Hematocrito (Método de Microhematocrito)
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
           <p className={commonTextStyle}>
            El método de microhematocrito es una técnica estándar para determinar el porcentaje del volumen sanguíneo ocupado por los eritrocitos.
          </p>
          <AIImage 
            className="rounded-md shadow-md mx-auto" 
            alt="Microhematocrito" 
            dataAiHint="microhematocrit centrifuge reader" 
            width={600} 
            height={350} 
          />

          <h3 className={subHeadingStyle}>Principio</h3>
          <p className={commonTextStyle}>
            Separación de los componentes sanguíneos por centrifugación. Los eritrocitos, al ser los elementos formes más densos, se empaquetan en el fondo del tubo capilar tras la centrifugación.
          </p>

          <h3 className={subHeadingStyle}>Técnica</h3>
          <ul className="space-y-2">
            <li className={listItemStyle}>Utilizar sangre anticoagulada con EDTA o sangre capilar directa en tubos capilares heparinizados.</li>
            <li className={listItemStyle}>Llenar el tubo capilar hasta aproximadamente 2/3 o 3/4 de su longitud, evitando la entrada de burbujas de aire.</li>
            <li className={listItemStyle}>Sellar un extremo del tubo con masilla especial o mediante calor (si se usan tubos sin sellante incorporado).</li>
            <li className={listItemStyle}>Colocar los tubos capilares en una microcentrífuga específica para hematocrito, con el extremo sellado hacia el exterior (periferia del rotor).</li>
            <li className={listItemStyle}>Centrifugar durante 5 minutos a 10,000-12,000 revoluciones por minuto (rpm) o según especificaciones del fabricante.</li>
          </ul>

          <h3 className={subHeadingStyle}>Lectura</h3>
          <p className={commonTextStyle}>
            Después de la centrifugación, se observan tres capas: plasma (superior, amarillento), capa leucoplaquetaria o "buffy coat" (media, blanquecina, compuesta por leucocitos y plaquetas) y eritrocitos empaquetados (inferior, roja).
            La lectura se realiza utilizando un lector de hematocrito manual o una regla milimetrada. Se mide la altura de la columna de eritrocitos y la altura total de la columna de sangre (eritrocitos + capa leucoplaquetaria + plasma), excluyendo la masilla de sellado.
          </p>
          <p className={commonTextStyle}>
            Hematocrito (%) = (Altura de la columna de eritrocitos / Altura total de la columna de sangre) x 100.
          </p>

          <h3 className={subHeadingStyle}>Interpretación</h3>
          <p className={commonTextStyle}>
            El valor se expresa como un porcentaje (%). Indica la proporción del volumen de sangre total que está compuesta por glóbulos rojos. Por ejemplo, un hematocrito del 45% significa que el 45% del volumen sanguíneo son eritrocitos. Los valores de referencia varían según edad y sexo.
          </p>

          <h3 className={subHeadingStyle}>Consideraciones Clave y Errores Comunes</h3>
          <ul className="space-y-2">
            <li className={listItemStyle}><strong>Tiempo o velocidad de centrifugación inadecuados:</strong> Insuficiente puede llevar a un empaquetamiento incompleto (falsamente alto si se incluye plasma atrapado o falsamente bajo si no se alcanza el empaquetamiento óptimo); excesivo puede causar hemólisis.</li>
            <li className={listItemStyle}><strong>Anticoagulante:</strong> Exceso de EDTA puede causar encogimiento de eritrocitos (falsamente bajo). Proporción incorrecta.</li>
            <li className={listItemStyle}><strong>Mal sellado del tubo:</strong> Pérdida de muestra durante la centrifugación.</li>
            <li className={listItemStyle}><strong>Presencia de burbujas de aire:</strong> Interfieren con la correcta sedimentación y lectura.</li>
            <li className={listItemStyle}><strong>Lectura incorrecta:</strong> Error al alinear el tubo en el lector o al interpretar la escala. No excluir la capa leucoplaquetaria de la columna de eritrocitos (falsamente alto).</li>
            <li className={listItemStyle}><strong>Hemólisis en la muestra:</strong> Puede dar resultados falsamente bajos.</li>
            <li className={listItemStyle}><strong>Muestras lipémicas:</strong> Dificultan la visualización de las capas.</li>
          </ul>
           <Alert variant="default" className="bg-accent/20 border-accent">
            <Info className="h-5 w-5 text-accent-foreground" />
            <AlertTitle className="font-headline text-accent-foreground">Precisión</AlertTitle>
            <AlertDescription className="text-accent-foreground/90">
              Asegurar la calibración de la centrífuga, el uso de tubos adecuados y la correcta técnica de llenado, sellado y lectura es crucial.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    ),
  },
  {
    id: "determinacion-hemoglobina",
    title: "Determinación de Hemoglobina",
    emoji: "🔴",
    content: () => (
      <Card className="w-full shadow-lg">
        <CardHeader>
          <CardTitle className="text-3xl font-bold text-primary flex items-center">
            <Beaker className="text-4xl mr-3" /> Determinación de Hemoglobina (Método de Cianmetahemoglobina - Drabkin)
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className={commonTextStyle}>
            La determinación cuantitativa de la concentración de hemoglobina en sangre es un parámetro fundamental del hemograma. El método de referencia es el de la cianmetahemoglobina.
          </p>
          <AIImage 
            className="rounded-md shadow-md mx-auto" 
            alt="Determinación de Hemoglobina" 
            dataAiHint="hemoglobin test spectrophotometer" 
            width={600} 
            height={350} 
          />

          <h3 className={subHeadingStyle}>Fundamento</h3>
          <p className={commonTextStyle}>
            La sangre se diluye en una solución (reactivo de Drabkin) que contiene ferricianuro de potasio y cianuro de potasio. El ferricianuro oxida el hierro de la hemoglobina de su estado ferroso (Fe<sup>2+</sup>) a férrico (Fe<sup>3+</sup>), formando metahemoglobina. La metahemoglobina reacciona con el cianuro de potasio para formar cianmetahemoglobina, un compuesto de color rojo estable. La intensidad del color es directamente proporcional a la concentración de hemoglobina y se mide espectrofotométricamente.
          </p>

          <h3 className={subHeadingStyle}>Técnica</h3>
          <ul className="space-y-2">
            <li className={listItemStyle}>Tomar un volumen preciso de sangre total anticoagulada (generalmente 20 µL).</li>
            <li className={listItemStyle}>Mezclar con un volumen preciso del reactivo de Drabkin (generalmente 5 mL).</li>
            <li className={listItemStyle}>Dejar reposar la mezcla durante un tiempo determinado (usualmente 3-5 minutos a temperatura ambiente) para permitir la conversión completa a cianmetahemoglobina.</li>
            <li className={listItemStyle}>Leer la absorbancia de la solución en un espectrofotómetro a una longitud de onda de 540 nm, utilizando el reactivo de Drabkin como blanco.</li>
            <li className={listItemStyle}>Calcular la concentración de hemoglobina comparando la absorbancia de la muestra con la de un estándar de cianmetahemoglobina de concentración conocida o mediante un factor de calibración.</li>
          </ul>

          <h3 className={subHeadingStyle}>Reactivos</h3>
          <ul className="space-y-2">
            <li className={listItemStyle}><strong>Solución de Drabkin:</strong> Contiene ferricianuro de potasio, cianuro de potasio, fosfato dihidrógeno de potasio y un detergente no iónico (como Nonidet P-40 o Sterox SE) para lisar los eritrocitos y liberar la hemoglobina. Es fotosensible y tóxica.</li>
            <li className={listItemStyle}><strong>Estándar de Cianmetahemoglobina:</strong> Solución de cianmetahemoglobina de concentración conocida, utilizada para calibrar el método.</li>
          </ul>
          
          <h3 className={subHeadingStyle}>Ventajas y Limitaciones</h3>
          <ul className="space-y-2">
            <li className={listItemStyle}><strong>Ventajas:</strong> Es el método de referencia internacional, alta precisión y reproducibilidad, el estándar de cianmetahemoglobina es estable. Mide casi todas las formas de hemoglobina (oxihemoglobina, desoxihemoglobina, metahemoglobina, carboxihemoglobina), excepto la sulfohemoglobina.</li>
            <li className={listItemStyle}><strong>Limitaciones/Errores comunes:</strong>
              <ul className="list-disc ml-6 mt-1">
                <li><strong>Turbidez:</strong> Muestras lipémicas (alta concentración de lípidos) o con leucocitosis muy elevadas (&gt;50,000/µL) pueden causar turbidez, resultando en lecturas falsamente altas. Se puede corregir centrifugando la mezcla y leyendo el sobrenadante, o usando un blanco de muestra.</li>
                <li><strong>Hemoglobina fetal (HbF) muy alta:</strong> Puede resistir la lisis.</li>
                <li><strong>Precipitación de proteínas:</strong> Globulinas anormales (ej. en mieloma múltiple) pueden precipitar.</li>
                <li><strong>Errores de pipeteo:</strong> Incorrecta proporción sangre/reactivo.</li>
                <li><strong>Instrumentación:</strong> Calibración incorrecta del espectrofotómetro, cubetas sucias.</li>
                <li><strong>Reactivo de Drabkin deteriorado:</strong> Por exposición a la luz o contaminación.</li>
              </ul>
            </li>
          </ul>
          <Alert variant="destructive">
            <AlertTriangle className="h-5 w-5" />
            <AlertTitle className="font-headline">Toxicidad</AlertTitle>
            <AlertDescription>
              El reactivo de Drabkin contiene cianuro y debe manejarse con extrema precaución, evitando el contacto con ácidos (libera gas cianhídrico tóxico) y desechándolo según normativas de seguridad.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    ),
  },
  {
    id: "indices-eritrocitarios",
    title: "Cálculo de Índices Eritrocitarios",
    emoji: "🧮",
    content: () => (
      <Card className="w-full shadow-lg">
        <CardHeader>
          <CardTitle className="text-3xl font-bold text-primary flex items-center">
            <Calculator className="text-4xl mr-3" /> Cálculo de Índices Eritrocitarios
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className={commonTextStyle}>
            Los índices eritrocitarios, también conocidos como índices corpusculares o constantes corpusculares, son cálculos que proporcionan información sobre el tamaño promedio de los glóbulos rojos y su contenido de hemoglobina. Son esenciales para la clasificación morfológica de las anemias.
          </p>
          <AIImage 
            className="rounded-md shadow-md mx-auto" 
            alt="Índices Eritrocitarios" 
            dataAiHint="red blood cells analysis" 
            width={600} 
            height={300} 
          />

          <p className={commonTextStyle}>
            Estos índices se calculan a partir de los valores obtenidos en el hemograma: recuento de eritrocitos (RBC, en millones/µL), concentración de hemoglobina (Hb, en g/dL) y hematocrito (Hct, en %).
          </p>

          <h3 className={subHeadingStyle}>Volumen Corpuscular Medio (VCM)</h3>
          <p className={commonTextStyle}>Indica el volumen promedio de un eritrocito. Se expresa en femtolitros (fL).</p>
          <p className="font-mono bg-muted p-2 rounded-md">VCM (fL) = (Hematocrito (%) x 10) / Recuento de Eritrocitos (millones/µL)</p>
          <ul className="list-disc ml-6 mt-2">
            <li><strong>Normocítico:</strong> VCM dentro del rango de referencia (generalmente 80-100 fL).</li>
            <li><strong>Microcítico:</strong> VCM disminuido (ej. anemia ferropénica, talasemias).</li>
            <li><strong>Macrocítico:</strong> VCM aumentado (ej. anemia megaloblástica por deficiencia de B12/folato, hepatopatías).</li>
          </ul>

          <h3 className={subHeadingStyle}>Hemoglobina Corpuscular Media (HCM)</h3>
          <p className={commonTextStyle}>Indica la cantidad (masa) promedio de hemoglobina contenida en un eritrocito. Se expresa en picogramos (pg).</p>
          <p className="font-mono bg-muted p-2 rounded-md">HCM (pg) = (Hemoglobina (g/dL) x 10) / Recuento de Eritrocitos (millones/µL)</p>
          <ul className="list-disc ml-6 mt-2">
            <li>Generalmente sigue las variaciones del VCM. Un VCM bajo suele acompañarse de HCM bajo.</li>
          </ul>
          
          <h3 className={subHeadingStyle}>Concentración de Hemoglobina Corpuscular Media (CHCM)</h3>
          <p className={commonTextStyle}>Indica la concentración promedio de hemoglobina en un volumen dado de eritrocitos empaquetados (o el porcentaje del eritrocito ocupado por hemoglobina). Se expresa en gramos por decilitro (g/dL) o porcentaje (%).</p>
          <p className="font-mono bg-muted p-2 rounded-md">CHCM (g/dL) = (Hemoglobina (g/dL) x 100) / Hematocrito (%)</p>
          <ul className="list-disc ml-6 mt-2">
            <li><strong>Normocrómico:</strong> CHCM dentro del rango de referencia (generalmente 32-36 g/dL).</li>
            <li><strong>Hipocrómico:</strong> CHCM disminuida (ej. anemia ferropénica, talasemias). Indica menor contenido de Hb en relación al tamaño del eritrocito.</li>
            <li>Un CHCM elevado es raro, pero puede verse en esferocitosis hereditaria o por artefactos (aglutinación de eritrocitos, hemólisis).</li>
          </ul>
          
          <h3 className={subHeadingStyle}>Amplitud de Distribución Eritrocitaria (ADE o RDW)</h3>
           <p className={commonTextStyle}>Mide la variación en el tamaño de los eritrocitos (anisocitosis). Un RDW elevado indica una mayor heterogeneidad en el tamaño de los glóbulos rojos. Es proporcionado directamente por los contadores hematológicos automáticos.</p>

          <Alert variant="default" className="bg-accent/20 border-accent">
            <Info className="h-5 w-5 text-accent-foreground" />
            <AlertTitle className="font-headline text-accent-foreground">Utilidad Clínica</AlertTitle>
            <AlertDescription className="text-accent-foreground/90">
             Los índices eritrocitarios son cruciales para la clasificación inicial de las anemias, orientando hacia posibles causas y estudios adicionales.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    ),
  },
  {
    id: "recuento-reticulocitos",
    title: "Recuento de Reticulocitos",
    emoji: "🔄",
    content: () => (
      <Card className="w-full shadow-lg">
        <CardHeader>
          <CardTitle className="text-3xl font-bold text-primary flex items-center">
            <ScanSearch className="text-4xl mr-3" /> Recuento de Reticulocitos
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className={commonTextStyle}>
            El recuento de reticulocitos es una medida de la producción de glóbulos rojos (eritropoyesis) por la médula ósea. Los reticulocitos son eritrocitos jóvenes e inmaduros que aún contienen ARN ribosomal.
          </p>
          <AIImage 
            className="rounded-md shadow-md mx-auto" 
            alt="Reticulocitos al microscopio" 
            dataAiHint="reticulocytes smear microscope" 
            width={600} 
            height={350} 
          />

          <h3 className={subHeadingStyle}>Fundamento</h3>
          <p className={commonTextStyle}>
            Se utiliza una tinción supravital, como el azul de cresilo brillante o el nuevo azul de metileno. Estos colorantes precipitan el ARN ribosomal restante en los reticulocitos, formando un retículo o gránulos de color azul oscuro visibles al microscopio.
          </p>

          <h3 className={subHeadingStyle}>Técnica Manual</h3>
          <ul className="space-y-2">
            <li className={listItemStyle}>Mezclar volúmenes iguales de sangre anticoagulada (EDTA) con la solución de colorante supravital.</li>
            <li className={listItemStyle}>Incubar la mezcla a 37°C durante 15-30 minutos, o a temperatura ambiente por un tiempo más prolongado, para permitir la captación del colorante.</li>
            <li className={listItemStyle}>Realizar un frotis delgado con la mezcla teñida en un portaobjetos. Dejar secar al aire.</li>
            <li className={listItemStyle}>Observar al microscopio con objetivo de inmersión (100x).</li>
            <li className={listItemStyle}>Contar el número de reticulocitos por cada 1000 eritrocitos en un área donde las células estén bien distribuidas. Se deben identificar los eritrocitos que contienen al menos dos gránulos de material reticular teñido.</li>
          </ul>

          <h3 className={subHeadingStyle}>Cálculo y Resultado</h3>
          <p className={commonTextStyle}>
            El resultado se expresa como porcentaje de reticulocitos:
          </p>
          <p className="font-mono bg-muted p-2 rounded-md">Reticulocitos (%) = (Número de reticulocitos contados / Número de eritrocitos contados (generalmente 1000)) x 100</p>
          <p className={commonTextStyle}>
            También se puede calcular el recuento absoluto de reticulocitos:
          </p>
          <p className="font-mono bg-muted p-2 rounded-md">Reticulocitos absolutos (/µL) = (Reticulocitos (%) x Recuento de Eritrocitos (millones/µL) x 10000) / 100</p>
          <p className={commonTextStyle}>En casos de anemia, es importante corregir el recuento de reticulocitos según el hematocrito del paciente (Índice de Producción Reticulocitaria - IPR).</p>
          
          <h3 className={subHeadingStyle}>Interpretación</h3>
          <ul className="list-disc ml-6 mt-2">
            <li><strong>Aumentado:</strong> Indica aumento de la producción eritrocitaria (ej. en respuesta a hemorragia, hemólisis, o tratamiento de anemia ferropénica).</li>
            <li><strong>Disminuido o Normal en Anemia:</strong> Indica una respuesta inadecuada de la médula ósea (ej. anemia aplásica, crisis aplásica, deficiencias nutricionales severas).</li>
          </ul>

          <h3 className={subHeadingStyle}>Consideraciones y Errores Comunes</h3>
          <ul className="space-y-2">
            <li className={listItemStyle}><strong>Tinción incorrecta:</strong> Tiempo de incubación o proporción sangre/colorante inadecuados.</li>
            <li className={listItemStyle}><strong>Mala diferenciación:</strong> Confusión de reticulocitos con eritrocitos que contienen punteado basófilo o cuerpos de Howell-Jolly (estos se tiñen con Wright, no son supravitales para ARN).</li>
            <li className={listItemStyle}><strong>Frotis de mala calidad:</strong> Distribución celular no uniforme.</li>
            <li className={listItemStyle}><strong>Error estadístico:</strong> Por contar un número insuficiente de células.</li>
          </ul>
          <p className={commonTextStyle}>Los contadores hematológicos automáticos modernos pueden realizar recuentos de reticulocitos por citometría de flujo, ofreciendo mayor precisión y parámetros adicionales (ej. fracción de reticulocitos inmaduros - FRI).</p>
        </CardContent>
      </Card>
    ),
  },
  {
    id: "frotis-morfologia",
    title: "Frotis Sanguíneo y Coloración",
    emoji: "🔬",
    content: () => (
      <Card className="w-full shadow-lg">
        <CardHeader>
          <CardTitle className="text-3xl font-bold text-primary flex items-center">
            <Microscope className="text-4xl mr-3" /> Frotis Sanguíneo y Coloración de Wright
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className={commonTextStyle}>
            El frotis sanguíneo (o extensión sanguínea) es una preparación que permite la observación microscópica detallada de las células sanguíneas. Es una herramienta diagnóstica crucial en hematología para evaluar la morfología celular y realizar el recuento diferencial leucocitario manual.
          </p>
          <AIImage 
            className="rounded-md shadow-md mx-auto" 
            alt="Frotis sanguíneo al microscopio" 
            dataAiHint="blood smear microscope cells" 
            width={600} 
            height={400} 
          />
          
          <h3 className={subHeadingStyle}>Objetivo</h3>
          <p className={commonTextStyle}>Evaluar la morfología, tamaño, color y distribución de eritrocitos, leucocitos y plaquetas, así como identificar células anormales o inmaduras y parásitos sanguíneos.</p>

          <h3 className={subHeadingStyle}>Técnica de Extensión</h3>
          <ul className="space-y-2">
            <li className={listItemStyle}>Utilizar sangre anticoagulada con EDTA (idealmente fresca, &lt;2-4 horas) o sangre capilar directa.</li>
            <li className={listItemStyle}>Colocar una pequeña gota de sangre (2-3 mm de diámetro) en un extremo de un portaobjetos limpio y desengrasado.</li>
            <li className={listItemStyle}>Utilizar otro portaobjetos (extensor), con borde liso, colocándolo delante de la gota en un ángulo de 30-45°.</li>
            <li className={listItemStyle}>Retroceder el extensor hasta tocar la gota, permitiendo que la sangre se extienda por capilaridad a lo largo del borde.</li>
            <li className={listItemStyle}>Con un movimiento rápido, suave y uniforme, deslizar el extensor hacia el otro extremo del portaobjetos, manteniendo el ángulo y la presión constante.</li>
            <li className={listItemStyle}>Un frotis ideal debe tener una cabeza (inicio grueso), cuerpo (zona de lectura ideal) y cola (final delgado, con forma de pluma). Debe ocupar aproximadamente 2/3 de la longitud del portaobjetos y no llegar a los bordes laterales.</li>
            <li className={listItemStyle}>Dejar secar al aire rápidamente. Se puede usar un ventilador pequeño (aire frío).</li>
          </ul>

          <h3 className={subHeadingStyle}>Coloración de Wright (o Wright-Giemsa)</h3>
          <p className={commonTextStyle}>Es una tinción policromática de tipo Romanowsky, que contiene eosina (ácida, tiñe estructuras básicas como la hemoglobina y gránulos eosinófilos de color rosa/rojo) y azul de metileno y sus derivados (azures, básicos, tiñen estructuras ácidas como los ácidos nucleicos y gránulos basófilos de color azul/púrpura).</p>
          <ul className="space-y-2">
            <li className={listItemStyle}><strong>Fijación:</strong> Cubrir el frotis seco con metanol absoluto durante unos segundos a minutos para fijar las células al portaobjetos.</li>
            <li className={listItemStyle}><strong>Tinción:</strong> Cubrir el frotis con la solución de colorante de Wright durante un tiempo específico (1-3 minutos).</li>
            <li className={listItemStyle}><strong>Buffer:</strong> Añadir una solución tampón (buffer fosfato pH 6.4-6.8) en igual o doble volumen al colorante. Mezclar soplando suavemente. Se debe formar una capa metálica verdosa (brillo de eosina). Dejar actuar (3-7 minutos).</li>
            <li className={listItemStyle}><strong>Lavado:</strong> Lavar con agua destilada o buffer hasta que el frotis adquiera un color rosado.</li>
            <li className={listItemStyle}><strong>Secado:</strong> Dejar secar al aire en posición vertical.</li>
          </ul>

          <h3 className={subHeadingStyle}>Lectura y Evaluación Microscópica</h3>
          <ul className="space-y-2">
            <li className={listItemStyle}>Se inicia la observación con objetivo de bajo aumento (10x) para evaluar la calidad del frotis, distribución celular y presencia de agregados plaquetarios o células grandes en los bordes.</li>
            <li className={listItemStyle}>Se selecciona la zona ideal de lectura (cuerpo del frotis), donde los eritrocitos están apenas superpuestos o se tocan ligeramente.</li>
            <li className={listItemStyle}>Se cambia a objetivo de inmersión (100x) añadiendo una gota de aceite de inmersión.</li>
            <li className={listItemStyle}><strong>Evaluación de Eritrocitos:</strong> Tamaño (normocitosis, microcitosis, macrocitosis, anisocitosis), forma (poiquilocitosis: drepanocitos, eliptocitos, esferocitos, etc.), coloración (normocromía, hipocromía, policromasia), presencia de inclusiones (cuerpos de Howell-Jolly, punteado basófilo, anillos de Cabot, etc.).</li>
            <li className={listItemStyle}><strong>Evaluación de Leucocitos:</strong> Realizar recuento diferencial de 100 leucocitos (o más), identificar tipos (neutrófilos, linfocitos, monocitos, eosinófilos, basófilos), evaluar madurez, segmentación nuclear, características del citoplasma (granulaciones tóxicas, vacuolas), presencia de inclusiones o anomalías (ej. Pelger-Huët). Identificar blastos u otras células anormales.</li>
            <li className={listItemStyle}><strong>Evaluación de Plaquetas:</strong> Estimar su número por campo, evaluar tamaño (normales, gigantes/macroplaquetas), granularidad y presencia de agregados.</li>
          </ul>
        </CardContent>
      </Card>
    )
  },
  {
    id: "conteo-leucocitario",
    title: "Conteo Leucocitario y Fórmula Diferencial",
    emoji: "🧑‍🔬",
    content: () => (
      <Card className="w-full shadow-lg">
        <CardHeader>
          <CardTitle className="text-3xl font-bold text-primary flex items-center">
            <UsersRound className="text-4xl mr-3" /> Conteo Leucocitario y Fórmula Diferencial
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className={commonTextStyle}>
            El conteo leucocitario total (WBC) y la fórmula diferencial proporcionan información sobre el número total y las proporciones relativas de los diferentes tipos de glóbulos blancos en la sangre.
          </p>
          <AIImage 
            className="rounded-md shadow-md mx-auto" 
            alt="Fórmula leucocitaria" 
            dataAiHint="leukocyte differential count" 
            width={600} 
            height={350} 
          />
          
          <h3 className={subHeadingStyle}>Conteo Leucocitario Total</h3>
          <p className={commonTextStyle}>Actualmente se realiza de forma rutinaria mediante contadores hematológicos automáticos. Los métodos manuales (cámara de Neubauer) son laboriosos y menos precisos, reservándose para situaciones especiales.</p>

          <h3 className={subHeadingStyle}>Fórmula Leucocitaria Diferencial Manual</h3>
          <p className={commonTextStyle}>Se realiza mediante la observación microscópica de un frotis sanguíneo teñido (generalmente con Wright).</p>
          <ul className="space-y-2">
            <li className={listItemStyle}>Se identifican y cuentan al menos 100 leucocitos consecutivos en la zona ideal del frotis (objetivo 100x).</li>
            <li className={listItemStyle}>Cada leucocito se clasifica en uno de los cinco tipos principales: neutrófilos (segmentados y en banda/cayado), linfocitos, monocitos, eosinófilos y basófilos.</li>
            <li className={listItemStyle}>También se deben anotar células inmaduras (blastos, promielocitos, etc.) o anormales si están presentes.</li>
          </ul>

          <h3 className={subHeadingStyle}>Resultados</h3>
          <ul className="space-y-2">
            <li className={listItemStyle}><strong>Fórmula Relativa:</strong> El porcentaje de cada tipo de leucocito contado (ej. Neutrófilos 60%, Linfocitos 30%, etc.).</li>
            <li className={listItemStyle}><strong>Fórmula Absoluta:</strong> El número absoluto de cada tipo de leucocito por unidad de volumen de sangre. Se calcula multiplicando el porcentaje relativo de cada tipo por el recuento leucocitario total.
              <p className="font-mono bg-muted p-1 rounded-md mt-1 text-sm">Ej: Recuento absoluto de Neutrófilos/µL = (Neutrófilos (%) / 100) x Recuento Leucocitario Total (/µL)</p>
            </li>
          </ul>
          <p className={commonTextStyle}>Los valores absolutos son clínicamente más significativos que los relativos.</p>
          
          <Alert variant="default" className="bg-accent/20 border-accent">
            <Info className="h-5 w-5 text-accent-foreground" />
            <AlertTitle className="font-headline text-accent-foreground">Importancia Clínica</AlertTitle>
            <AlertDescription className="text-accent-foreground/90">
             Alteraciones en el conteo total o en la fórmula diferencial pueden indicar infecciones, inflamación, alergias, leucemias, u otras condiciones hematológicas y no hematológicas.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    ),
  },
  // 5. Otras Pruebas y Tecnologías
  {
    id: "velocidad-sedimentacion",
    title: "Velocidad de Sedimentación Globular",
    emoji: "📏",
    content: () => (
      <Card className="w-full shadow-lg">
        <CardHeader>
          <CardTitle className="text-3xl font-bold text-primary flex items-center">
            <AlignVerticalSpaceAround className="text-4xl mr-3" /> Velocidad de Sedimentación Globular (VSG o VHS)
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className={commonTextStyle}>
            La Velocidad de Sedimentación Globular (VSG), también conocida como Velocidad de Hemossedimentación (VHS) o Eritrosedimentación, es una prueba inespecífica que mide la velocidad a la que los eritrocitos sedimentan en un tubo de ensayo vertical estandarizado durante un período de una hora.
          </p>
          <AIImage 
            className="rounded-md shadow-md mx-auto" 
            alt="Tubos de VSG" 
            dataAiHint="ESR tubes rack" 
            width={500} 
            height={400} 
          />

          <h3 className={subHeadingStyle}>Fundamento</h3>
          <p className={commonTextStyle}>
            Los eritrocitos son más densos que el plasma y tienden a sedimentar. En condiciones normales, los eritrocitos tienen una carga superficial negativa que causa repulsión mutua, enlenteciendo la sedimentación. En procesos inflamatorios, infecciosos o neoplásicos, aumentan las proteínas plasmáticas asimétricas (especialmente fibrinógeno e inmunoglobulinas). Estas proteínas disminuyen la carga negativa de los eritrocitos, promoviendo su agregación en forma de "pilas de monedas" (rouleaux). Estas agrupaciones son más grandes y pesadas, por lo que sedimentan más rápidamente.
          </p>

          <h3 className={subHeadingStyle}>Método Westergren (Modificado)</h3>
          <ul className="space-y-2">
            <li className={listItemStyle}>Se utiliza sangre anticoagulada con citrato de sodio (proporción sangre:anticoagulante 4:1) o EDTA (diluida con solución salina o citrato).</li>
            <li className={listItemStyle}>La sangre se introduce en un tubo de Westergren, que es una pipeta de vidrio o plástico de 300 mm de longitud, con un diámetro interno de 2.5 mm y graduada de 0 a 200 mm.</li>
            <li className={listItemStyle}>El tubo se coloca en posición estrictamente vertical en un soporte especial, a temperatura ambiente (18-25°C) y libre de vibraciones.</li>
            <li className={listItemStyle}>Después de exactamente 60 minutos (1 hora), se mide la distancia en milímetros desde el menisco superior del plasma hasta el tope de la columna de eritrocitos sedimentados.</li>
          </ul>
          <p className={commonTextStyle}>Existen métodos automatizados que pueden ofrecer resultados más rápidos.</p>

          <h3 className={subHeadingStyle}>Interpretación</h3>
          <p className={commonTextStyle}>El resultado se expresa en milímetros por hora (mm/h). Los valores de referencia varían con la edad y el sexo.</p>
          <ul className="list-disc ml-6 mt-2">
            <li><strong>VSG Aumentada:</strong> Sugiere la presencia de procesos inflamatorios agudos o crónicos, infecciones, enfermedades autoinmunes, neoplasias, necrosis tisular, embarazo, hiperproteinemias. Es un marcador inespecífico.</li>
            <li><strong>VSG Muy Elevada (&gt;100 mm/h):</strong> Frecuentemente asociada a infecciones severas, enfermedades del tejido conectivo, mieloma múltiple, polimialgia reumática.</li>
            <li><strong>VSG Disminuida o Normal:</strong> No descarta enfermedad. Algunas condiciones pueden cursar con VSG baja (policitemia, esferocitosis, hipofibrinogenemia).</li>
          </ul>

          <h3 className={subHeadingStyle}>Factores que Influyen y Errores Comunes</h3>
          <ul className="space-y-2">
            <li className={listItemStyle}><strong>Factores Técnicos:</strong>
              <ul className="list-disc ml-6 mt-1">
                <li>Inclinación del tubo (aumenta VSG).</li>
                <li>Vibraciones (aumenta VSG).</li>
                <li>Temperatura ambiente elevada (aumenta VSG).</li>
                <li>Retraso en la realización de la prueba (&gt;2h) (disminuye VSG).</li>
                <li>Proporción incorrecta sangre/anticoagulante.</li>
                <li>Burbujas de aire en el tubo.</li>
              </ul>
            </li>
            <li className={listItemStyle}><strong>Factores Fisiológicos/Patológicos:</strong>
               <ul className="list-disc ml-6 mt-1">
                <li><strong>Anemia:</strong> Tiende a aumentar la VSG (menos eritrocitos, menor impedimento a la sedimentación). Se debe interpretar con cautela en pacientes anémicos.</li>
                <li><strong>Policitemia:</strong> Disminuye la VSG.</li>
                <li><strong>Morfología eritrocitaria:</strong> Células como esferocitos o drepanocitos dificultan la formación de rouleaux y disminuyen la VSG.</li>
                <li><strong>Nivel de proteínas plasmáticas:</strong> Fibrinógeno, inmunoglobulinas aumentan VSG. Albúmina la disminuye.</li>
              </ul>
            </li>
          </ul>
        </CardContent>
      </Card>
    ),
  },
  {
    id: "pruebas-coagulacion",
    title: "Pruebas de Coagulación",
    emoji: "⏳",
    content: () => (
      <Card className="w-full shadow-lg">
        <CardHeader>
          <CardTitle className="text-3xl font-bold text-primary flex items-center">
            <Gauge className="text-4xl mr-3" /> Pruebas de Coagulación
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className={commonTextStyle}>
            Las pruebas de coagulación evalúan la capacidad de la sangre para formar coágulos (hemostasia). Son esenciales en el diagnóstico de trastornos hemorrágicos (ej. hemofilia) y trombóticos (ej. trombofilia), así como en el monitoreo de terapia anticoagulante. Las muestras se recogen en tubos con citrato de sodio (tapa celeste).
          </p>
          <AIImage 
            className="rounded-md shadow-md mx-auto" 
            alt="Pruebas de Coagulación en laboratorio" 
            dataAiHint="coagulation test lab" 
            width={600} 
            height={300} 
          />
          
          <h3 className={subHeadingStyle}>Pruebas Comunes</h3>

          <h4 className={subSubHeadingStyle}>a) Tiempo de Protrombina (TP)</h4>
          <ul className="space-y-1">
            <li className={listItemStyle}><strong>Evalúa:</strong> La vía extrínseca (Factor VII) y la vía común (Factores X, V, II -protrombina- y Fibrinógeno) de la coagulación.</li>
            <li className={listItemStyle}><strong>Técnica:</strong> Se añade tromboplastina cálcica (reactivo que contiene factor tisular y calcio) al plasma citratado del paciente. Se mide el tiempo en segundos que tarda en formarse el coágulo.</li>
            <li className={listItemStyle}><strong>Uso:</strong> Monitoreo de anticoagulantes orales (antagonistas de la vitamina K como warfarina), evaluación de función hepática (síntesis de factores), sospecha de deficiencia de factores de la vía extrínseca/común.</li>
          </ul>

          <h4 className={subSubHeadingStyle}>b) Tiempo Parcial de Tromboplastina Activado (TTPa o KPTT)</h4>
           <ul className="space-y-1">
            <li className={listItemStyle}><strong>Evalúa:</strong> La vía intrínseca (Factores XII, XI, IX, VIII, precalicreína, cininógeno de alto peso molecular) y la vía común (Factores X, V, II y Fibrinógeno).</li>
            <li className={listItemStyle}><strong>Técnica:</strong> Se añade al plasma citratado un activador de contacto (ej. caolín, sílice, ácido elágico) y fosfolípidos (cefalin, sustituto de plaquetas). Tras un período de incubación, se añade calcio y se mide el tiempo en segundos hasta la formación del coágulo.</li>
            <li className={listItemStyle}><strong>Uso:</strong> Monitoreo de terapia con heparina no fraccionada, detección de deficiencias de factores de la vía intrínseca/común, investigación de inhibidores (ej. anticoagulante lúpico).</li>
          </ul>

          <h4 className={subSubHeadingStyle}>c) INR (Razón Normalizada Internacional)</h4>
          <ul className="space-y-1">
            <li className={listItemStyle}><strong>Propósito:</strong> Estandarizar los resultados del TP entre diferentes laboratorios, especialmente para pacientes en terapia con anticoagulantes orales.</li>
            <li className={listItemStyle}><strong>Fórmula:</strong> INR = (TP del paciente (seg) / TP control normal del laboratorio (seg))<sup>ISI</sup></li>
            <li className={listItemStyle}><strong>ISI (Índice de Sensibilidad Internacional):</strong> Es un valor específico para cada lote de reactivo de tromboplastina, que relaciona su sensibilidad con un estándar internacional de referencia.</li>
          </ul>

          <h4 className={subSubHeadingStyle}>d) Fibrinógeno (Método de Clauss)</h4>
          <ul className="space-y-1">
            <li className={listItemStyle}><strong>Evalúa:</strong> La concentración funcional de fibrinógeno (Factor I) en plasma.</li>
            <li className={listItemStyle}><strong>Técnica:</strong> Se añade una alta concentración de trombina a una dilución de plasma citratado del paciente. Se mide el tiempo que tarda en formarse el coágulo. Este tiempo es inversamente proporcional a la concentración de fibrinógeno. El resultado se obtiene de una curva de calibración.</li>
            <li className={listItemStyle}><strong>Uso:</strong> Diagnóstico de hipo-, dis- o afibrinogenemia, evaluación de coagulación intravascular diseminada (CID).</li>
          </ul>
          
          <h4 className={subSubHeadingStyle}>e) Test de Mezcla (Prueba de Corrección)</h4>
           <ul className="space-y-1">
            <li className={listItemStyle}><strong>Propósito:</strong> Ayuda a distinguir si un TP o TTPa prolongado se debe a una deficiencia de factor(es) de coagulación o a la presencia de un inhibidor.</li>
            <li className={listItemStyle}><strong>Técnica:</strong> Se mezcla el plasma del paciente (con TP/TTPa prolongado) en proporción 1:1 con plasma normal (que contiene todos los factores en niveles normales). Se repite la prueba (TP o TTPa) en la mezcla, inmediatamente y a veces tras incubación.</li>
            <li className={listItemStyle}><strong>Interpretación:</strong>
              <ul className="list-disc ml-6 mt-1">
                <li>Si el resultado de la prueba en la mezcla se corrige (se normaliza o acerca a lo normal): Sugiere deficiencia de factor(es). El plasma normal aportó el factor deficiente.</li>
                <li>Si el resultado no se corrige (permanece prolongado): Sugiere la presencia de un inhibidor (ej. anticoagulante lúpico, inhibidor específico contra un factor).</li>
              </ul>
            </li>
          </ul>
          
          <h4 className={subSubHeadingStyle}>Otras Pruebas</h4>
          <p className={commonTextStyle}>Existen otras pruebas como el Tiempo de Trombina (TT), que mide la conversión de fibrinógeno a fibrina, y el Dímero-D, un producto de degradación de la fibrina útil en la exclusión de trombosis.</p>
        </CardContent>
      </Card>
    )
  },
  {
    id: "contadores-automaticos",
    title: "Contadores Hematológicos Automáticos",
    emoji: "💻",
    content: () => (
      <Card className="w-full shadow-lg">
        <CardHeader>
          <CardTitle className="text-3xl font-bold text-primary flex items-center">
            <CircuitBoard className="text-4xl mr-3" /> Evaluación con Contadores Hematológicos Automáticos
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className={commonTextStyle}>
            Los contadores hematológicos automáticos han revolucionado el laboratorio de hematología, permitiendo el análisis rápido, preciso y multiparamétrico de las muestras de sangre.
          </p>
          <AIImage 
            className="rounded-md shadow-md mx-auto" 
            alt="Contador Hematológico Automático" 
            dataAiHint="hematology analyzer machine" 
            width={600} 
            height={400} 
          />

          <h3 className={subHeadingStyle}>Tecnologías Principales</h3>
          <ul className="space-y-2">
            <li className={listItemStyle}>
              <strong>Impedancia Eléctrica (Principio de Coulter):</strong>
              <p className="ml-2 mt-1 text-sm">Las células sanguíneas, suspendidas en un diluyente conductor, pasan a través de una pequeña apertura (orificio) entre dos electrodos. Cada célula que atraviesa la apertura causa un cambio momentáneo en la resistencia eléctrica (impedancia) entre los electrodos. El número de pulsos generados corresponde al número de células, y la amplitud de cada pulso es proporcional al volumen celular. Esta tecnología se usa para el recuento y dimensionamiento de eritrocitos y plaquetas, y para el recuento total de leucocitos después de la lisis de los eritrocitos.</p>
            </li>
            <li className={listItemStyle}>
              <strong>Dispersión de Luz (Citometría de Flujo Óptica):</strong>
              <p className="ml-2 mt-1 text-sm">Las células, alineadas en un flujo laminar, pasan individualmente a través de un haz de luz láser. A medida que cada célula atraviesa el haz, dispersa la luz en diferentes ángulos. Detectores miden esta luz dispersada:
                <ul className="list-circle ml-6 mt-1">
                  <li><strong>Dispersión frontal (Forward Scatter - FSC):</strong> Relacionada con el tamaño celular.</li>
                  <li><strong>Dispersión lateral (Side Scatter - SSC):</strong> Relacionada con la complejidad interna de la célula (granularidad, forma del núcleo).</li>
                </ul>
                Algunos analizadores también usan fluorescencia, tiñendo las células con colorantes fluorescentes específicos para ARN/ADN o gránulos, lo que mejora la diferenciación leucocitaria y el recuento de reticulocitos.
              </p>
            </li>
            <li className={listItemStyle}>
              <strong>Citometría de Flujo Avanzada:</strong>
              <p className="ml-2 mt-1 text-sm">Los modelos más sofisticados combinan múltiples tecnologías (impedancia, radiofrecuencia, dispersión de luz láser, fluorescencia) y algoritmos complejos para proporcionar un recuento diferencial de leucocitos más preciso (5 partes o más), identificar poblaciones celulares anormales, y ofrecer parámetros avanzados.</p>
            </li>
          </ul>

          <h3 className={subHeadingStyle}>Parámetros Medidos y Calculados</h3>
          <p className={commonTextStyle}>Los contadores modernos proporcionan un Hemograma Completo (CBC) que incluye:</p>
          <ul className="space-y-1">
            <li className={listItemStyle}>Recuento de glóbulos rojos (RBC), Hemoglobina (Hb), Hematocrito (Hct).</li>
            <li className={listItemStyle}>Índices eritrocitarios: VCM, HCM, CHCM, RDW.</li>
            <li className={listItemStyle}>Recuento de plaquetas (PLT), Volumen Plaquetario Medio (VPM).</li>
            <li className={listItemStyle}>Recuento total de leucocitos (WBC).</li>
            <li className={listItemStyle}>Fórmula diferencial leucocitaria (porcentual y absoluta) de neutrófilos, linfocitos, monocitos, eosinófilos y basófilos.</li>
            <li className={listItemStyle}>Algunos equipos ofrecen recuento de reticulocitos, plaquetas reticuladas, y "banderas" (alarmas) que indican posibles anomalías o la necesidad de revisión microscópica.</li>
          </ul>

          <h3 className={subHeadingStyle}>Ventajas</h3>
          <ul className="space-y-2">
            <li className={listItemStyle}><strong>Rapidez:</strong> Procesamiento de un gran número de muestras en poco tiempo.</li>
            <li className={listItemStyle}><strong>Precisión y Reproducibilidad:</strong> Mayor que los métodos manuales, especialmente para recuentos celulares.</li>
            <li className={listItemStyle}><strong>Multianálisis:</strong> Múltiples parámetros obtenidos de una sola muestra.</li>
            <li className={listItemStyle}><strong>Reducción de errores subjetivos:</strong> Inherentes a los métodos manuales.</li>
            <li className={listItemStyle}><strong>Estandarización:</strong> Mejora la comparabilidad entre laboratorios.</li>
            <li className={listItemStyle}><strong>Volumen de muestra pequeño.</strong></li>
          </ul>
          
          <h3 className={subHeadingStyle}>Consideraciones y Limitaciones</h3>
           <ul className="space-y-2">
            <li className={listItemStyle}>Necesidad de calibración y control de calidad rigurosos.</li>
            <li className={listItemStyle}>Posibles interferencias (ej. crioaglutininas, plaquetas gigantes, eritrocitos nucleados pueden afectar recuentos).</li>
            <li className={listItemStyle}>Los analizadores generan "banderas" o alarmas ante resultados anormales o dudosos, que siempre requieren revisión del frotis sanguíneo por personal cualificado.</li>
            <li className={listItemStyle}>Costo de adquisición y mantenimiento de los equipos.</li>
          </ul>
        </CardContent>
      </Card>
    ),
  },
  {
    id: "tecnologia-contadores",
    title: "Tecnología de Contadores Hematológicos",
    emoji: "⚙️",
    content: () => (
      <Card className="w-full shadow-lg">
        <CardHeader>
          <CardTitle className="text-3xl font-bold text-primary flex items-center">
            <Cog className="text-4xl mr-3" /> Tecnología de Contadores Hematológicos
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className={commonTextStyle}>
            Exploración detallada de los principios tecnológicos detrás de los contadores hematológicos automáticos, como la impedancia eléctrica (Coulter), citometría de flujo (dispersión de luz láser y fluorescencia), y métodos citoquímicos. Se discutirán sus aplicaciones, ventajas, limitaciones e interferencias comunes.
          </p>
          <AIImage 
            className="rounded-md shadow-md mx-auto" 
            alt="Interior de contador hematológico" 
            dataAiHint="hematology analyzer technology" 
            width={600} 
            height={300} 
          />
           <Alert variant="default">
            <Info className="h-5 w-5" />
            <AlertTitle>En Construcción</AlertTitle>
            <AlertDescription>
              Esta sección profundizará en los mecanismos internos de los analizadores hematológicos y cómo estos afectan la interpretación de resultados.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    ),
  },
  // 6. Interpretación y Referencias
  {
    id: "parametros-hematologicos",
    title: "Parámetros Hematológicos de Referencia",
    emoji: "📊",
    content: () => (
      <Card className="w-full shadow-lg">
        <CardHeader>
          <CardTitle className="text-3xl font-bold text-primary flex items-center">
            <ListChecks className="text-4xl mr-3" /> Parámetros Hematológicos de Referencia
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className={commonTextStyle}>
            Esta sección presentará tablas con los valores de referencia comunes para los principales parámetros hematológicos en adultos y, si es posible, variaciones por edad y sexo.
          </p>
          <AIImage 
            className="rounded-md shadow-md mx-auto" 
            alt="Tabla de referencia" 
            dataAiHint="medical chart values" 
            width={600} 
            height={300} 
          />
          <Alert variant="default">
            <Info className="h-5 w-5" />
            <AlertTitle>En Construcción</AlertTitle>
            <AlertDescription>
              Estamos recopilando y formateando los datos de referencia. ¡Vuelve pronto! Es crucial recordar que los valores de referencia pueden variar ligeramente entre diferentes laboratorios.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    ),
  },
  {
    id: "valores-alerta",
    title: "Valores de Alerta en Hematología",
    emoji: "🔔",
    content: () => (
      <Card className="w-full shadow-lg">
        <CardHeader>
          <CardTitle className="text-3xl font-bold text-primary flex items-center">
            <BellRing className="text-4xl mr-3" /> Valores de Alerta Críticos
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className={commonTextStyle}>
            Identificación de valores hematológicos críticos que requieren notificación inmediata al personal médico debido a su potencial riesgo para el paciente. Estos pueden incluir, por ejemplo: Hemoglobina extremadamente baja o alta, Recuento de plaquetas peligrosamente bajo, Recuento de leucocitos extremadamente bajo o alto con presencia de blastos, etc. 
          </p>
          <AIImage 
            className="rounded-md shadow-md mx-auto" 
            alt="Alerta médica" 
            dataAiHint="medical alert symbol" 
            width={600} 
            height={300} 
          />
           <Alert variant="destructive">
            <AlertTriangle className="h-5 w-5" />
            <AlertTitle>Importancia Clínica</AlertTitle>
            <AlertDescription>
             El reconocimiento y comunicación oportuna de valores críticos es vital. Se detallarán los rangos específicos y el protocolo de comunicación. Contenido en desarrollo.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    ),
  },
  {
    id: "interpretacion-hemograma",
    title: "Interpretación Avanzada de Hemograma",
    emoji: "📈",
    content: () => (
      <Card className="w-full shadow-lg">
        <CardHeader>
          <CardTitle className="text-3xl font-bold text-primary flex items-center">
            <BarChart3 className="text-4xl mr-3" /> Interpretación Avanzada del Hemograma
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className={commonTextStyle}>
            Guías y ejemplos para la interpretación de resultados complejos del hemograma, correlacionando diferentes parámetros y considerando el contexto clínico. Se abordarán escenarios como anemias de difícil clasificación, patrones leucocitarios en diversas patologías (infecciones, neoplasias), y la integración de índices eritrocitarios y plaquetarios avanzados.
          </p>
          <AIImage 
            className="rounded-md shadow-md mx-auto" 
            alt="Análisis de datos de hemograma" 
            dataAiHint="data analysis charts" 
            width={600} 
            height={300} 
          />
           <Alert variant="default">
            <Info className="h-5 w-5" />
            <AlertTitle>En Desarrollo</AlertTitle>
            <AlertDescription>
              Se incluirán casos clínicos interactivos y patrones de resultados para una comprensión más profunda de cómo diversas condiciones afectan el hemograma.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    ),
  },
  // 7. Recursos Adicionales
  {
    id: "simuladores-interactivos",
    title: "Simuladores Interactivos Adicionales",
    emoji: "🧠",
    content: () => (
      <Card className="w-full shadow-lg">
        <CardHeader>
          <CardTitle className="text-3xl font-bold text-primary flex items-center">
            <BrainCircuit className="text-4xl mr-3" /> Más Simuladores Interactivos
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className={commonTextStyle}>
            Esta sección podría albergar futuros simuladores para otros procedimientos o interpretaciones hematológicas, como identificación de células en frotis, casos de coagulación, etc.
          </p>
          <AIImage 
            className="rounded-md shadow-md mx-auto" 
            alt="Ideas de simulación" 
            dataAiHint="virtual reality lab" 
            width={600} 
            height={300} 
          />
           <Alert variant="default">
            <Info className="h-5 w-5" />
            <AlertTitle>Próximas Adiciones</AlertTitle>
            <AlertDescription>
              Planeamos expandir nuestra gama de herramientas interactivas para cubrir más aspectos de la hematología clínica.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    )
  }
];
