import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";
import { InteractiveDashboard } from "@/components/InteractiveDashboard";
import { PatientFormTabs } from "@/components/PatientFormTabs";
import { usePredictions } from "@/hooks/usePredictions";
import { generatePatientPDF } from "@/utils/pdfGenerator";
import { PatientData } from "@/services/predictionService";
import { Download } from "lucide-react";

// Demo clinical case based on orthodontic literature
const CASO_CLINICO_DEMO: PatientData = {
  firstName: "María",
  lastName: "González",
  age: "14",
  gender: "female",
  dateOfBirth: "2009-03-15",
  malocclusionType: "Clase II División 1",
  skeletal_class: "class2",
  molar_relationship: "clase_ii",
  overjet: "7.2",
  overbite: "4.8",
  midline_deviation: "1.5",
  sna: "84.5",
  snb: "78.0", 
  anb: "6.5",
  impa: "88.0",
  fma: "27.5",
  y_axis: "61.0",
  snGoGn: "32.0",
  wits: "4.2",
  indiceLittle: "8.5",
  discrepanciaArcoSup: "-4.2",
  discrepanciaArcoInf: "-3.8",
  previous_orthodontics: false,
  habits: ["succion_digital", "respiracion_bucal"],
  medical_history: "Sin antecedentes médicos relevantes. Paciente sana.",
  respiracion: "bucal",
  cooperacionEstimada: "buena",
  perfilFacial: "convexo",
  competenciaLabial: "incompetente",
  exposicionGingival: "normal",
  motivoConsulta: "Apiñamiento anterior y protrusión dental. Preocupación estética de los padres.",
  treatment_goals: ["alineacion", "overjet", "perfil", "estabilidad"],
  patient_concerns: "Los padres están preocupados por la apariencia de los dientes anteriores y el perfil facial convexo."
};

export const PatientForm = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [formData, setFormData] = useState<PatientData>(CASO_CLINICO_DEMO);
  
  const { predictions, sensitivityAnalysis } = usePredictions(formData);

  const handleInputChange = (field: string, value: string | string[]) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const loadNewCase = () => {
    // Reset to empty form for new case
    setFormData({
      firstName: "",
      lastName: "",
      age: "",
      gender: "",
      dateOfBirth: "",
      malocclusionType: "",
      skeletal_class: "",
      molar_relationship: "",
      overjet: "",
      overbite: "",
      midline_deviation: "",
      sna: "",
      snb: "",
      anb: "",
      impa: "",
      fma: "",
      y_axis: "",
      snGoGn: "",
      wits: "",
      indiceLittle: "",
      discrepanciaArcoSup: "",
      discrepanciaArcoInf: "",
      previous_orthodontics: false,
      habits: [],
      medical_history: "",
      respiracion: "",
      cooperacionEstimada: "",
      perfilFacial: "",
      competenciaLabial: "",
      exposicionGingival: "",
      motivoConsulta: "",
      treatment_goals: [],
      patient_concerns: ""
    });
    
    toast({
      title: "Nuevo Caso",
      description: "Formulario limpio listo para nuevo paciente.",
    });
  };

  const downloadReport = async () => {
    try {
      await generatePatientPDF(formData, predictions, sensitivityAnalysis);
      
      toast({
        title: "PDF Generado",
        description: "El reporte ha sido descargado exitosamente.",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "No se pudo generar el PDF. Intente nuevamente.",
        variant: "destructive"
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/20 p-4">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header Section */}
        <div className="text-center space-y-4 py-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-r from-primary to-clinical rounded-xl flex items-center justify-center shadow-medical">
              <span className="text-primary-foreground font-bold text-lg">OA</span>
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-clinical bg-clip-text text-transparent">
              OrthoPredict AI
            </h1>
          </div>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Sistema de predicción ortodóncica basado en IA para análisis clínico preciso y planificación optimizada del tratamiento
          </p>
        </div>

        {/* Main Form and Dashboard Container */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          {/* Form Section */}
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-primary/10 to-clinical/10 p-6 rounded-lg border-l-4 border-primary">
              <h2 className="text-2xl font-bold text-primary mb-2">Evaluación del Paciente</h2>
              <p className="text-muted-foreground">Complete los datos para generar predicciones precisas</p>
            </div>

            <PatientFormTabs formData={formData} onInputChange={handleInputChange} />

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4 justify-center">
              <Button 
                onClick={downloadReport}
                className="bg-clinical hover:bg-clinical/90 text-clinical-foreground"
              >
                <Download className="h-4 w-4 mr-2" />
                Generar Reporte PDF
              </Button>
            </div>
          </div>

          {/* Interactive Dashboard */}
          <div className="space-y-6">
            <InteractiveDashboard 
              predicciones={predictions}
              formData={formData}
              onLoadNewCase={loadNewCase}
              onDownloadReport={downloadReport}
            />
          </div>
        </div>
      </div>
    </div>
  );
};