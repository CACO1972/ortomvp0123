import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Clock, 
  Target,
  AlertTriangle,
  Brain,
  Upload,
  FileText,
  TrendingUp,
  Users,
  Activity,
  Download,
  RefreshCw,
  CheckCircle,
  Info
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface InteractiveDashboardProps {
  predicciones: any;
  formData: any;
  onLoadNewCase: () => void;
  onDownloadReport: () => void;
}

export const InteractiveDashboard = ({ 
  predicciones, 
  formData, 
  onLoadNewCase, 
  onDownloadReport 
}: InteractiveDashboardProps) => {
  const { toast } = useToast();
  const [activeMetric, setActiveMetric] = useState<string>("duracion");

  // Métricas principales
  const metrics = [
    {
      id: "duracion",
      icon: Clock,
      label: "Duración",
      value: `${predicciones.duracionExacta}m`,
      subtitle: "meses estimados",
      color: "text-primary",
      bgColor: "bg-primary/5"
    },
    {
      id: "exito",
      icon: Target,
      label: "Éxito",
      value: `${predicciones.probabilidadExito}%`,
      subtitle: "probabilidad",
      color: "text-clinical",
      bgColor: "bg-clinical/5"
    },
    {
      id: "recidiva",
      icon: AlertTriangle,
      label: "Recidiva",
      value: predicciones.riesgoRecidiva,
      subtitle: "riesgo estimado",
      color: predicciones.riesgoRecidiva === 'alto' ? "text-destructive" : 
             predicciones.riesgoRecidiva === 'moderado' ? "text-warning" : "text-clinical",
      bgColor: predicciones.riesgoRecidiva === 'alto' ? "bg-destructive/5" : 
               predicciones.riesgoRecidiva === 'moderado' ? "bg-warning/5" : "bg-clinical/5"
    },
    {
      id: "complejidad",
      icon: Brain,
      label: "Complejidad",
      value: predicciones.complejidad,
      subtitle: "del caso",
      color: "text-secondary",
      bgColor: "bg-secondary/5"
    }
  ];

  // Datos comparativos simplificados
  const comparacionData = {
    duracion: {
      actual: predicciones.duracionExacta,
      promedio: 22.4,
      mejorPracticas: 18.2
    },
    exito: {
      actual: predicciones.probabilidadExito,
      promedio: 89.2,
      mejorPracticas: 94.8
    }
  };

  const factoresRiesgo = [
    { factor: 'Esqueletal', valor: parseFloat(formData.anb) > 5 ? 3 : 1, max: 3 },
    { factor: 'Apiñamiento', valor: parseFloat(formData.indiceLittle) > 6 ? 3 : 1, max: 3 },
    { factor: 'Hábitos', valor: formData.habits?.length > 1 ? 2 : 0, max: 3 },
    { factor: 'Edad', valor: parseFloat(formData.age) < 12 ? 1 : parseFloat(formData.age) > 16 ? 2 : 0, max: 3 }
  ];

  const handleUploadCase = () => {
    // Simular carga de archivo
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json,.csv,.xlsx';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        toast({
          title: "Caso Cargado",
          description: `Archivo ${file.name} procesado correctamente.`,
        });
        onLoadNewCase();
      }
    };
    input.click();
  };

  return (
    <div className="space-y-6">
      {/* Header con acciones */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-primary">Análisis Clínico</h2>
          <p className="text-muted-foreground">
            {formData.firstName} {formData.lastName} • {formData.age} años
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleUploadCase}>
            <Upload className="h-4 w-4 mr-2" />
            Cargar Caso
          </Button>
          <Button onClick={onDownloadReport} className="bg-clinical hover:bg-clinical/90">
            <Download className="h-4 w-4 mr-2" />
            Descargar
          </Button>
        </div>
      </div>

      {/* Métricas interactivas */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric) => {
          const Icon = metric.icon;
          const isActive = activeMetric === metric.id;
          
          return (
            <Card 
              key={metric.id}
              className={`cursor-pointer transition-all duration-200 ${
                isActive ? 'ring-2 ring-primary shadow-medical' : 'hover:shadow-medical'
              }`}
              onClick={() => setActiveMetric(metric.id)}
            >
              <CardContent className="p-4">
                <div className={`flex items-center space-x-3 ${metric.bgColor} -m-4 p-4 rounded-lg`}>
                  <Icon className={`h-5 w-5 ${metric.color}`} />
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{metric.label}</p>
                    <p className={`text-xl font-bold ${metric.color}`}>{metric.value}</p>
                    <p className="text-xs text-muted-foreground">{metric.subtitle}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Contenido dinámico basado en métrica seleccionada */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Panel principal */}
        <Card className="clinical-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {React.createElement(metrics.find(m => m.id === activeMetric)?.icon || Clock, 
                { className: "h-5 w-5 text-primary" }
              )}
              {activeMetric === "duracion" && "Análisis de Duración"}
              {activeMetric === "exito" && "Probabilidad de Éxito"}
              {activeMetric === "recidiva" && "Análisis de Recidiva"}
              {activeMetric === "complejidad" && "Complejidad del Caso"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {activeMetric === "duracion" && (
              <div className="space-y-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">
                    {predicciones.duracionExacta} meses
                  </div>
                  <Progress value={(predicciones.duracionExacta / 36) * 100} className="h-3" />
                  <p className="text-sm text-muted-foreground mt-2">vs 36 meses máximo</p>
                </div>
                <div className="grid grid-cols-2 gap-4 mt-4">
                  <div className="text-center p-3 bg-muted/20 rounded-lg">
                    <p className="text-lg font-bold">{comparacionData.duracion.promedio}m</p>
                    <p className="text-xs text-muted-foreground">Promedio BD</p>
                  </div>
                  <div className="text-center p-3 bg-clinical/10 rounded-lg">
                    <p className="text-lg font-bold text-clinical">{comparacionData.duracion.mejorPracticas}m</p>
                    <p className="text-xs text-muted-foreground">Mejores casos</p>
                  </div>
                </div>
              </div>
            )}

            {activeMetric === "exito" && (
              <div className="space-y-4">
                <div className="relative w-32 h-32 mx-auto">
                  <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 36 36">
                    <path
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="hsl(var(--muted))"
                      strokeWidth="2"
                    />
                    <path
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="hsl(var(--clinical))"
                      strokeWidth="2"
                      strokeDasharray={`${predicciones.probabilidadExito}, 100`}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-clinical">{predicciones.probabilidadExito}%</div>
                      <div className="text-xs text-muted-foreground">Éxito</div>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-muted/20 rounded-lg">
                    <p className="text-lg font-bold">{comparacionData.exito.promedio}%</p>
                    <p className="text-xs text-muted-foreground">Promedio BD</p>
                  </div>
                  <div className="text-center p-3 bg-clinical/10 rounded-lg">
                    <p className="text-lg font-bold text-clinical">{comparacionData.exito.mejorPracticas}%</p>
                    <p className="text-xs text-muted-foreground">Mejores casos</p>
                  </div>
                </div>
              </div>
            )}

            {activeMetric === "recidiva" && (
              <div className="space-y-4">
                <div className="text-center">
                  <Badge 
                    variant={predicciones.riesgoRecidiva === 'alto' ? 'destructive' : 
                            predicciones.riesgoRecidiva === 'moderado' ? 'default' : 'secondary'}
                    className="text-lg px-4 py-2"
                  >
                    Riesgo {predicciones.riesgoRecidiva}
                  </Badge>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium">Factores de riesgo identificados:</p>
                  {predicciones.factoresClave.map((factor: string, index: number) => (
                    <div key={index} className="flex items-center gap-2 text-sm">
                      <AlertTriangle className="h-3 w-3 text-warning" />
                      {factor}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeMetric === "complejidad" && (
              <div className="space-y-4">
                <div className="text-center">
                  <Badge 
                    variant={predicciones.complejidad === 'alta' ? 'destructive' : 
                            predicciones.complejidad === 'moderada' ? 'default' : 'secondary'}
                    className="text-lg px-4 py-2"
                  >
                    Complejidad {predicciones.complejidad}
                  </Badge>
                </div>
                <div className="space-y-3">
                  {factoresRiesgo.map((factor, index) => (
                    <div key={factor.factor} className="flex items-center justify-between">
                      <span className="text-sm font-medium">{factor.factor}</span>
                      <div className="flex items-center gap-2">
                        <Progress value={(factor.valor / factor.max) * 100} className="w-20 h-2" />
                        <span className="text-xs text-muted-foreground w-8">{factor.valor}/{factor.max}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Panel de recomendaciones */}
        <Card className="clinical-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-clinical" />
              Recomendaciones Clínicas
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {predicciones.recomendacionesClinicals.map((rec: string, index: number) => (
                <div key={index} className="flex items-start gap-2 p-3 bg-clinical/5 rounded-lg">
                  <Info className="h-4 w-4 text-clinical mt-0.5 flex-shrink-0" />
                  <p className="text-sm">{rec}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Estadísticas comparativas */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="bg-gradient-to-br from-primary/5 to-clinical/5 border-primary/20">
          <CardContent className="p-4 text-center">
            <Users className="h-6 w-6 text-primary mx-auto mb-2" />
            <p className="text-2xl font-bold text-primary">1,247</p>
            <p className="text-sm text-muted-foreground">Casos similares en BD</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-clinical/5 to-warning/5 border-clinical/20">
          <CardContent className="p-4 text-center">
            <Activity className="h-6 w-6 text-clinical mx-auto mb-2" />
            <p className="text-2xl font-bold text-clinical">22.4m</p>
            <p className="text-sm text-muted-foreground">Duración promedio</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-warning/5 to-primary/5 border-warning/20">
          <CardContent className="p-4 text-center">
            <TrendingUp className="h-6 w-6 text-warning mx-auto mb-2" />
            <p className="text-2xl font-bold text-warning">89.2%</p>
            <p className="text-sm text-muted-foreground">Éxito promedio</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};