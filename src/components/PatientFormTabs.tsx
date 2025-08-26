import React, { memo } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { 
  User, 
  Calendar, 
  Ruler, 
  Brain,
  FileText
} from "lucide-react";
import { PatientData } from '@/services/predictionService';

interface PatientFormTabsProps {
  formData: PatientData;
  onInputChange: (field: string, value: string | string[]) => void;
}

const malocclusionTypes = [
  "Clase I - Neutroclusión",
  "Clase II División 1",
  "Clase II División 2", 
  "Clase III",
  "Mordida Abierta Anterior",
  "Mordida Cruzada Posterior",
  "Mordida Cruzada Anterior",
  "Línea Media Desviada",
  "Apiñamiento Severo",
  "Diastemas Múltiples"
];

const skeletalClasses = [
  { value: "class1", label: "Clase I Esqueletal" },
  { value: "class2", label: "Clase II Esqueletal" },
  { value: "class3", label: "Clase III Esqueletal" }
];

const molarRelationships = [
  { value: "clase_i", label: "Clase I Molar" },
  { value: "clase_ii", label: "Clase II Molar" },
  { value: "clase_iii", label: "Clase III Molar" }
];

const habitsOptions = [
  { value: "succion_digital", label: "Succión Digital" },
  { value: "respiracion_bucal", label: "Respiración Bucal" },
  { value: "bruxismo", label: "Bruxismo" },
  { value: "onicofagia", label: "Onicofagia" },
  { value: "interposicion_lingual", label: "Interposición Lingual" }
];

const treatmentGoals = [
  { value: "alineacion", label: "Alineación Dental" },
  { value: "overjet", label: "Corrección Overjet" },
  { value: "overbite", label: "Corrección Overbite" },
  { value: "perfil", label: "Mejora del Perfil" },
  { value: "estabilidad", label: "Estabilidad a Largo Plazo" },
  { value: "funcional", label: "Mejora Funcional" }
];

export const PatientFormTabs = memo(({ formData, onInputChange }: PatientFormTabsProps) => {
  const handleHabitsChange = (habit: string, checked: boolean) => {
    const currentHabits = formData.habits || [];
    if (checked) {
      onInputChange("habits", [...currentHabits, habit]);
    } else {
      onInputChange("habits", currentHabits.filter(h => h !== habit));
    }
  };

  const handleGoalsChange = (goal: string, checked: boolean) => {
    const currentGoals = formData.treatment_goals || [];
    if (checked) {
      onInputChange("treatment_goals", [...currentGoals, goal]);
    } else {
      onInputChange("treatment_goals", currentGoals.filter(g => g !== goal));
    }
  };

  return (
    <Tabs defaultValue="demographic" className="w-full max-w-4xl mx-auto">
      <TabsList className="grid w-full grid-cols-5">
        <TabsTrigger value="demographic" className="flex items-center gap-2">
          <User className="h-4 w-4" />
          Datos
        </TabsTrigger>
        <TabsTrigger value="clinical" className="flex items-center gap-2">
          <FileText className="h-4 w-4" />
          Clínico
        </TabsTrigger>
        <TabsTrigger value="cephalometric" className="flex items-center gap-2">
          <Ruler className="h-4 w-4" />
          Cefalometría
        </TabsTrigger>
        <TabsTrigger value="analysis" className="flex items-center gap-2">
          <Brain className="h-4 w-4" />
          Análisis
        </TabsTrigger>
        <TabsTrigger value="goals" className="flex items-center gap-2">
          <Calendar className="h-4 w-4" />
          Objetivos
        </TabsTrigger>
      </TabsList>

      <TabsContent value="demographic">
        <Card className="clinical-card">
          <CardHeader>
            <CardTitle>Información Demográfica</CardTitle>
            <CardDescription>Datos básicos del paciente</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">Nombre</Label>
                <Input
                  id="firstName"
                  value={formData.firstName}
                  onChange={(e) => onInputChange("firstName", e.target.value)}
                  placeholder="Nombre del paciente"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Apellido</Label>
                <Input
                  id="lastName"
                  value={formData.lastName}
                  onChange={(e) => onInputChange("lastName", e.target.value)}
                  placeholder="Apellido del paciente"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="age">Edad</Label>
                <Input
                  id="age"
                  type="number"
                  value={formData.age}
                  onChange={(e) => onInputChange("age", e.target.value)}
                  placeholder="Edad en años"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="gender">Género</Label>
                <Select value={formData.gender} onValueChange={(value) => onInputChange("gender", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccionar género" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Masculino</SelectItem>
                    <SelectItem value="female">Femenino</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="dateOfBirth">Fecha de Nacimiento</Label>
                <Input
                  id="dateOfBirth"
                  type="date"
                  value={formData.dateOfBirth}
                  onChange={(e) => onInputChange("dateOfBirth", e.target.value)}
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="clinical">
        <Card className="clinical-card">
          <CardHeader>
            <CardTitle>Diagnóstico Clínico</CardTitle>
            <CardDescription>Clasificación y medidas clínicas</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="malocclusionType">Tipo de Maloclusión</Label>
              <Select value={formData.malocclusionType} onValueChange={(value) => onInputChange("malocclusionType", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Seleccionar tipo de maloclusión" />
                </SelectTrigger>
                <SelectContent>
                  {malocclusionTypes.map((type) => (
                    <SelectItem key={type} value={type}>{type}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="skeletal_class">Clase Esqueletal</Label>
                <Select value={formData.skeletal_class} onValueChange={(value) => onInputChange("skeletal_class", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccionar clase esqueletal" />
                  </SelectTrigger>
                  <SelectContent>
                    {skeletalClasses.map((cls) => (
                      <SelectItem key={cls.value} value={cls.value}>{cls.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="molar_relationship">Relación Molar</Label>
                <Select value={formData.molar_relationship} onValueChange={(value) => onInputChange("molar_relationship", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccionar relación molar" />
                  </SelectTrigger>
                  <SelectContent>
                    {molarRelationships.map((rel) => (
                      <SelectItem key={rel.value} value={rel.value}>{rel.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="overjet">Overjet (mm)</Label>
                <Input
                  id="overjet"
                  type="number"
                  step="0.1"
                  value={formData.overjet}
                  onChange={(e) => onInputChange("overjet", e.target.value)}
                  placeholder="0.0"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="overbite">Overbite (mm)</Label>
                <Input
                  id="overbite"
                  type="number"
                  step="0.1"
                  value={formData.overbite}
                  onChange={(e) => onInputChange("overbite", e.target.value)}
                  placeholder="0.0"
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="cephalometric">
        <Card className="clinical-card">
          <CardHeader>
            <CardTitle>Análisis Cefalométrico</CardTitle>
            <CardDescription>Medidas cefalométricas estándar</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="sna">SNA (°)</Label>
                <Input
                  id="sna"
                  type="number"
                  step="0.1"
                  value={formData.sna}
                  onChange={(e) => onInputChange("sna", e.target.value)}
                  placeholder="82.0"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="snb">SNB (°)</Label>
                <Input
                  id="snb"
                  type="number"
                  step="0.1"
                  value={formData.snb}
                  onChange={(e) => onInputChange("snb", e.target.value)}
                  placeholder="80.0"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="anb">ANB (°)</Label>
                <Input
                  id="anb"
                  type="number"
                  step="0.1"
                  value={formData.anb}
                  onChange={(e) => onInputChange("anb", e.target.value)}
                  placeholder="2.0"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="impa">IMPA (°)</Label>
                <Input
                  id="impa"
                  type="number"
                  step="0.1"
                  value={formData.impa}
                  onChange={(e) => onInputChange("impa", e.target.value)}
                  placeholder="90.0"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="fma">FMA (°)</Label>
                <Input
                  id="fma"
                  type="number"
                  step="0.1"
                  value={formData.fma}
                  onChange={(e) => onInputChange("fma", e.target.value)}
                  placeholder="25.0"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="wits">Wits (mm)</Label>
                <Input
                  id="wits"
                  type="number"
                  step="0.1"
                  value={formData.wits}
                  onChange={(e) => onInputChange("wits", e.target.value)}
                  placeholder="0.0"
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="analysis">
        <Card className="clinical-card">
          <CardHeader>
            <CardTitle>Análisis de Modelos y Hábitos</CardTitle>
            <CardDescription>Discrepancias y factores de riesgo</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="indiceLittle">Índice de Little (mm)</Label>
                <Input
                  id="indiceLittle"
                  type="number"
                  step="0.1"
                  value={formData.indiceLittle}
                  onChange={(e) => onInputChange("indiceLittle", e.target.value)}
                  placeholder="0.0"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cooperacionEstimada">Cooperación Estimada</Label>
                <Select value={formData.cooperacionEstimada} onValueChange={(value) => onInputChange("cooperacionEstimada", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Evaluar cooperación" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="excelente">Excelente</SelectItem>
                    <SelectItem value="buena">Buena</SelectItem>
                    <SelectItem value="regular">Regular</SelectItem>
                    <SelectItem value="deficiente">Deficiente</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-4">
              <Label>Hábitos Presentes</Label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {habitsOptions.map((habit) => (
                  <div key={habit.value} className="flex items-center space-x-2">
                    <Switch
                      id={habit.value}
                      checked={formData.habits?.includes(habit.value) || false}
                      onCheckedChange={(checked) => handleHabitsChange(habit.value, checked)}
                    />
                    <Label htmlFor={habit.value}>{habit.label}</Label>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="medical_history">Historia Médica</Label>
              <Textarea
                id="medical_history"
                value={formData.medical_history}
                onChange={(e) => onInputChange("medical_history", e.target.value)}
                placeholder="Antecedentes médicos relevantes..."
                rows={3}
              />
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="goals">
        <Card className="clinical-card">
          <CardHeader>
            <CardTitle>Objetivos de Tratamiento</CardTitle>
            <CardDescription>Metas terapéuticas y expectativas</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <Label>Objetivos de Tratamiento</Label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {treatmentGoals.map((goal) => (
                  <div key={goal.value} className="flex items-center space-x-2">
                    <Switch
                      id={goal.value}
                      checked={formData.treatment_goals?.includes(goal.value) || false}
                      onCheckedChange={(checked) => handleGoalsChange(goal.value, checked)}
                    />
                    <Label htmlFor={goal.value}>{goal.label}</Label>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="motivoConsulta">Motivo de Consulta</Label>
              <Textarea
                id="motivoConsulta"
                value={formData.motivoConsulta}
                onChange={(e) => onInputChange("motivoConsulta", e.target.value)}
                placeholder="Descripción del motivo principal de consulta..."
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="patient_concerns">Preocupaciones del Paciente/Padres</Label>
              <Textarea
                id="patient_concerns"
                value={formData.patient_concerns}
                onChange={(e) => onInputChange("patient_concerns", e.target.value)}
                placeholder="Preocupaciones específicas expresadas por el paciente o padres..."
                rows={3}
              />
            </div>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
});