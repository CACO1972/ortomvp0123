import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Brain, 
  Users, 
  Clock, 
  TrendingUp, 
  AlertTriangle,
  Calendar,
  BarChart3,
  Activity,
  Microscope,
  Target,
  CheckCircle
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export const Dashboard = () => {
  const navigate = useNavigate();

  const stats = [
    { title: "Análisis Completados", value: "147", icon: Brain, color: "text-primary", change: "+12%" },
    { title: "Pacientes Activos", value: "89", icon: Users, color: "text-clinical", change: "+8%" },
    { title: "Tiempo Ahorrado", value: "67h", icon: Clock, color: "text-warning", change: "+25%" },
    { title: "Precisión Promedio", value: "76%", icon: Target, color: "text-secondary", change: "+3%" },
  ];

  const recentAnalyses = [
    { id: "A-2024-001", patient: "Paciente #1247", type: "Clase II Div 1", status: "Completado", risk: "Bajo", duration: "18-22 meses" },
    { id: "A-2024-002", patient: "Paciente #1248", type: "Clase I Apiñamiento", status: "En Proceso", risk: "Medio", duration: "14-16 meses" },
    { id: "A-2024-003", patient: "Paciente #1249", type: "Clase III Esqueletal", status: "Pendiente", risk: "Alto", duration: "24-30 meses" },
  ];

  const clinicalAlerts = [
    { type: "Predicción", message: "3 pacientes con alto riesgo de recidiva requieren seguimiento", severity: "warning" },
    { type: "Biomecánica", message: "Revisión de fuerzas recomendada en 2 casos activos", severity: "info" },
    { type: "Cumplimiento", message: "Actualización de consentimientos informados disponible", severity: "success" },
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "warning": return "text-warning bg-warning-subtle border-warning";
      case "info": return "text-primary bg-primary-subtle border-primary";
      case "success": return "text-clinical bg-clinical-subtle border-clinical";
      default: return "text-muted-foreground bg-muted border-border";
    }
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "Alto": return "bg-destructive text-destructive-foreground";
      case "Medio": return "bg-warning text-warning-foreground";
      case "Bajo": return "bg-clinical text-clinical-foreground";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard Clínico</h1>
          <p className="text-muted-foreground">Vista general de análisis predictivos y actividad del sistema</p>
        </div>
        <Button 
          onClick={() => navigate("/patient/new")}
          className="bg-gradient-to-r from-primary to-clinical text-primary-foreground shadow-medical"
        >
          <Users className="mr-2 h-4 w-4" />
          Nuevo Análisis
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className="shadow-medical hover:shadow-clinical transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{stat.value}</div>
              <p className="text-xs text-clinical">
                {stat.change} desde el mes anterior
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Recent Analyses */}
        <Card className="lg:col-span-2 shadow-medical">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-primary" />
              Análisis Recientes
            </CardTitle>
            <CardDescription>Últimos análisis predictivos realizados</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentAnalyses.map((analysis, index) => (
                <div key={index} className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-accent transition-colors">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-foreground">{analysis.id}</span>
                      <Badge variant="outline">{analysis.patient}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{analysis.type}</p>
                    <p className="text-sm text-clinical">Duración estimada: {analysis.duration}</p>
                  </div>
                  <div className="text-right space-y-2">
                    <Badge className={getRiskColor(analysis.risk)} >
                      {analysis.risk} Riesgo
                    </Badge>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      {analysis.status === "Completado" && <CheckCircle className="h-3 w-3 text-clinical" />}
                      {analysis.status === "En Proceso" && <Activity className="h-3 w-3 text-warning" />}
                      {analysis.status === "Pendiente" && <Clock className="h-3 w-3 text-muted-foreground" />}
                      {analysis.status}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <Button 
              variant="outline" 
              className="w-full mt-4"
              onClick={() => navigate("/reports")}
            >
              Ver Todos los Análisis
            </Button>
          </CardContent>
        </Card>

        {/* Clinical Alerts */}
        <Card className="shadow-medical">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-warning" />
              Alertas Clínicas
            </CardTitle>
            <CardDescription>Notificaciones importantes del sistema</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {clinicalAlerts.map((alert, index) => (
              <div key={index} className={`p-3 rounded-lg border ${getSeverityColor(alert.severity)}`}>
                <div className="font-medium text-sm mb-1">{alert.type}</div>
                <p className="text-xs">{alert.message}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="shadow-medical">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Microscope className="h-5 w-5 text-clinical" />
            Acciones Rápidas
          </CardTitle>
          <CardDescription>Herramientas y funciones más utilizadas</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button 
              variant="outline" 
              className="h-16 flex-col gap-2"
              onClick={() => navigate("/patient/new")}
            >
              <Users className="h-5 w-5" />
              Nuevo Paciente
            </Button>
            <Button 
              variant="outline" 
              className="h-16 flex-col gap-2"
              onClick={() => navigate("/cephalometry")}
            >
              <Microscope className="h-5 w-5" />
              Análisis Cefalométrico
            </Button>
            <Button 
              variant="outline" 
              className="h-16 flex-col gap-2"
              onClick={() => navigate("/biomechanics")}
            >
              <TrendingUp className="h-5 w-5" />
              Simulación Biomecánica
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};