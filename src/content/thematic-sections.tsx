import type { ReactNode } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertTriangle, Info } from 'lucide-react';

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
  // Placeholder for other 13 sections for brevity in this example
  // Add more sections here following the same structure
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
  // Add 12 more placeholder sections here...
  // For example:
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
            El frotis sanguíneo permite la observación microscópica de las células sanguíneas, evaluando su morfología y detectando anomalías.
          </p>
          <Image src="https://placehold.co/600x400.png" alt="Frotis sanguíneo" width={600} height={400} className="rounded-md shadow-md mx-auto" data-ai-hint="blood smear microscope" />
          <h3 className={subHeadingStyle}>Componentes Evaluados</h3>
           <ul className="space-y-2">
            <li className={listItemStyle}><strong>Eritrocitos:</strong> Tamaño, forma, coloración, inclusiones.</li>
            <li className={listItemStyle}><strong>Leucocitos:</strong> Madurez, segmentación nuclear, granulaciones, inclusiones.</li>
            <li className={listItemStyle}><strong>Plaquetas:</strong> Tamaño, granularidad, agregación.</li>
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
            Las pruebas de coagulación evalúan la capacidad de la sangre para formar coágulos y son esenciales en el diagnóstico de trastornos hemorrágicos y trombóticos.
          </p>
          <Image src="https://placehold.co/600x300.png" alt="Pruebas de Coagulación" width={600} height={300} className="rounded-md shadow-md mx-auto" data-ai-hint="coagulation test" />
          <h3 className={subHeadingStyle}>Pruebas Comunes</h3>
           <ul className="space-y-2">
            <li className={listItemStyle}><strong>Tiempo de Protrombina (TP):</strong> Evalúa la vía extrínseca y común.</li>
            <li className={listItemStyle}><strong>Tiempo de Tromboplastina Parcial Activada (TTPa):</strong> Evalúa la vía intrínseca y común.</li>
            <li className={listItemStyle}><strong>Fibrinógeno:</strong> Mide la cantidad de fibrinógeno funcional.</li>
            <li className={listItemStyle}><strong>Test de Mezcla:</strong> Ayuda a diferenciar deficiencias de factores de inhibidores.</li>
            <li className={listItemStyle}><strong>INR (International Normalized Ratio):</strong> Estandariza los resultados del TP, especialmente para el monitoreo de anticoagulantes orales.</li>
          </ul>
        </CardContent>
      </Card>
    )
  }
];
