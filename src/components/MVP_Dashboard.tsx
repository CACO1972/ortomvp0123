import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
// Visual components replaced with CSS-based charts for better compatibility
import { 
  Activity, 
  TrendingUp, 
  Users, 
  Clock, 
  Target,
  AlertTriangle,
  CheckCircle,
  Brain
} from "lucide-react";

interface DashboardProps {
  predicciones: any;
  formData: any;
}

export const MVP_Dashboard = ({ predicciones, formData }: DashboardProps) => {
  // Datos para gráficos
  const factoresRiesgo = [
    { factor: 'Esqueletal', valor: parseFloat(formData.anb) > 5 ? 3 : 1, color: '#ef4444' },
    { factor: 'Apiñamiento', valor: parseFloat(formData.indiceLittle) > 6 ? 3 : 1, color: '#f97316' },
    { factor: 'Hábitos', valor: formData.habits?.length > 1 ? 2 : 0, color: '#eab308' },
    { factor: 'Edad', valor: parseFloat(formData.age) < 12 ? 1 : parseFloat(formData.age) > 16 ? 2 : 0, color: '#22c55e' }
  ];

  const exitoData = [
    { name: 'Éxito', value: predicciones.probabilidadExito, fill: '#22c55e' },
    { name: 'Riesgo', value: 100 - predicciones.probabilidadExito, fill: '#ef4444' }
  ];

  const comparacionData = [
    { mes: 0, actual: 0, promedio: 0 },
    { mes: 6, actual: 25, promedio: 20 },
    { mes: 12, actual: 50, promedio: 45 },
    { mes: 18, actual: 75, promedio: 70 },
    { mes: predicciones.duracionExacta, actual: 100, promedio: 90 }
  ];

  return (
    <div className="space-y-6">
      {/* Métricas Principales */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="clinical-card">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Clock className="h-4 w-4 text-primary" />
              <div className="space-y-1">
                <p className="text-sm font-medium">Duración</p>
                <p className="success-metrics">{predicciones.duracionExacta}m</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="clinical-card">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Target className="h-4 w-4 text-clinical" />
              <div className="space-y-1">
                <p className="text-sm font-medium">Éxito</p>
                <p className="success-metrics">{predicciones.probabilidadExito}%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="clinical-card">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="h-4 w-4 text-warning" />
              <div className="space-y-1">
                <p className="text-sm font-medium">Recidiva</p>
                <p className="success-metrics capitalize">{predicciones.riesgoRecidiva}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="clinical-card">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Brain className="h-4 w-4 text-secondary" />
              <div className="space-y-1">
                <p className="text-sm font-medium">Complejidad</p>
                <p className="success-metrics capitalize">{predicciones.complejidad}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Gráficos Principales */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Factores de Riesgo */}
        <Card className="clinical-card">
          <CardHeader>
            <CardTitle className="text-primary">Análisis de Factores</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {factoresRiesgo.map((factor, index) => (
                <div key={factor.factor} className="flex items-center justify-between">
                  <span className="text-sm font-medium">{factor.factor}</span>
                  <div className="flex items-center gap-2">
                    <div className="w-20 bg-muted rounded-full h-2">
                      <div 
                        className="h-2 rounded-full" 
                        style={{ 
                          width: `${(factor.valor / 3) * 100}%`,
                          backgroundColor: factor.color 
                        }}
                      />
                    </div>
                    <span className="text-xs text-muted-foreground w-8">{factor.valor}/3</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Probabilidad de Éxito */}
        <Card className="clinical-card">
          <CardHeader>
            <CardTitle className="text-clinical">Probabilidad de Éxito</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center">
            <div className="relative w-32 h-32 mx-auto">
              <div className="absolute inset-0 rounded-full border-8 border-muted"></div>
              <div 
                className="absolute inset-0 rounded-full border-8 border-clinical border-r-transparent border-b-transparent transform -rotate-90"
                style={{
                  background: `conic-gradient(#22c55e 0deg ${(predicciones.probabilidadExito / 100) * 360}deg, #ef4444 ${(predicciones.probabilidadExito / 100) * 360}deg 360deg)`
                }}
              ></div>
              <div className="absolute inset-4 bg-background rounded-full flex items-center justify-center">
                <div className="text-center">
                  <p className="text-xl font-bold text-clinical">{predicciones.probabilidadExito}%</p>
                  <p className="text-xs text-muted-foreground">Éxito</p>
                </div>
              </div>
            </div>
            <div className="mt-4 flex gap-4 text-center">
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 bg-clinical rounded"></div>
                <span className="text-xs">Éxito</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 bg-destructive rounded"></div>
                <span className="text-xs">Riesgo</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Timeline de Progreso */}
      <Card className="clinical-card">
        <CardHeader>
          <CardTitle className="text-primary">Timeline de Tratamiento vs Promedio</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="relative">
              <div className="flex justify-between text-xs text-muted-foreground mb-2">
                <span>0 meses</span>
                <span>{predicciones.duracionExacta} meses</span>
                <span>36 meses max</span>
              </div>
              <Progress value={(predicciones.duracionExacta / 36) * 100} className="h-4" />
              <div className="mt-2 text-center">
                <span className="text-sm font-medium">Progreso estimado vs promedio de base de datos</span>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="p-3 bg-primary/5 rounded-lg">
                <p className="text-lg font-bold text-primary">{predicciones.duracionExacta}m</p>
                <p className="text-xs text-muted-foreground">Caso actual</p>
              </div>
              <div className="p-3 bg-clinical/5 rounded-lg">
                <p className="text-lg font-bold text-clinical">22.4m</p>
                <p className="text-xs text-muted-foreground">Promedio BD</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Estadísticas Comparativas */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="bg-gradient-to-br from-primary/5 to-clinical/5 border-primary/20">
          <CardContent className="p-4 text-center">
            <Users className="h-6 w-6 text-primary mx-auto mb-2" />
            <p className="text-2xl font-bold text-primary">1,247</p>
            <p className="text-sm text-muted-foreground">Casos similares</p>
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