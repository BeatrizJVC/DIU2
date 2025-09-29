import { Assistant } from '@/types/assistant';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { 
  CheckCircle, 
  Clock, 
  User,
  Users,
  AlertCircle
} from 'lucide-react';

interface AssistantStatusTabsProps {
  assistants: Assistant[];
}

const getStatusIcon = (status: Assistant['status']) => {
  switch (status) {
    case 'Confirmado':
      return <CheckCircle className="h-4 w-4 text-success" />;
    case 'En espera de confirmación':
      return <Clock className="h-4 w-4 text-warning" />;
    case 'Rechazado':
      return <AlertCircle className="h-4 w-4 text-destructive" />;
    default:
      return <User className="h-4 w-4 text-muted-foreground" />;
  }
};

const getStatusColor = (status: Assistant['status']) => {
  switch (status) {
    case 'Confirmado':
      return 'bg-success/10 text-success border-success/20';
    case 'En espera de confirmación':
      return 'bg-warning/10 text-warning border-warning/20';
    case 'Rechazado':
      return 'bg-destructive/10 text-destructive border-destructive/20';
    default:
      return 'bg-muted text-muted-foreground';
  }
};

export function AssistantStatusTabs({ assistants }: AssistantStatusTabsProps) {
  const confirmedAssistants = assistants.filter(a => a.status === 'Confirmado');
  const pendingAssistants = assistants.filter(a => a.status === 'En espera de confirmación');
  const rejectedAssistants = assistants.filter(a => a.status === 'Rechazado');

  if (confirmedAssistants.length === 0 && pendingAssistants.length === 0 && rejectedAssistants.length === 0) {
    return null;
  }

  return (
    <Card className="shadow-soft">
      <CardHeader className="pb-3">
        <CardTitle className="text-base flex items-center space-x-2">
          <Users className="h-4 w-4 text-primary" />
          <span>Estado de Postulaciones</span>
        </CardTitle>
      </CardHeader>
      
      <CardContent>
        <Tabs defaultValue="confirmed" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="confirmed" className="text-xs">
              Confirmados ({confirmedAssistants.length})
            </TabsTrigger>
            <TabsTrigger value="pending" className="text-xs">
              Pendientes ({pendingAssistants.length})
            </TabsTrigger>
            <TabsTrigger value="rejected" className="text-xs">
              Rechazados ({rejectedAssistants.length})
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="confirmed" className="mt-3">
            <div className="space-y-2">
              {confirmedAssistants.length === 0 ? (
                <p className="text-xs text-muted-foreground text-center py-4">
                  No hay ayudantes confirmados
                </p>
              ) : (
                confirmedAssistants.map((assistant) => (
                  <div key={assistant.id} className="flex items-center justify-between p-2 rounded-md bg-success/5 border border-success/10">
                    <div className="flex items-center space-x-2">
                      <Avatar className="h-6 w-6">
                        <AvatarImage src={assistant.profileImage} />
                        <AvatarFallback className="text-xs">
                          {assistant.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-xs font-medium">{assistant.name}</p>
                        <p className="text-xs text-muted-foreground">Paralelo {assistant.paralelo}</p>
                      </div>
                    </div>
                    <Badge className={`text-xs ${getStatusColor(assistant.status)}`}>
                      {getStatusIcon(assistant.status)}
                    </Badge>
                  </div>
                ))
              )}
            </div>
          </TabsContent>
          
          <TabsContent value="pending" className="mt-3">
            <div className="space-y-2">
              {pendingAssistants.length === 0 ? (
                <p className="text-xs text-muted-foreground text-center py-4">
                  No hay ayudantes pendientes
                </p>
              ) : (
                pendingAssistants.map((assistant) => (
                  <div key={assistant.id} className="flex items-center justify-between p-2 rounded-md bg-warning/5 border border-warning/10">
                    <div className="flex items-center space-x-2">
                      <Avatar className="h-6 w-6">
                        <AvatarImage src={assistant.profileImage} />
                        <AvatarFallback className="text-xs">
                          {assistant.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-xs font-medium">{assistant.name}</p>
                        <p className="text-xs text-muted-foreground">Paralelo {assistant.paralelo}</p>
                      </div>
                    </div>
                    <Badge className={`text-xs ${getStatusColor(assistant.status)}`}>
                      {getStatusIcon(assistant.status)}
                    </Badge>
                  </div>
                ))
              )}
            </div>
          </TabsContent>
          
          <TabsContent value="rejected" className="mt-3">
            <div className="space-y-2">
              {rejectedAssistants.length === 0 ? (
                <p className="text-xs text-muted-foreground text-center py-4">
                  No hay ayudantes rechazados
                </p>
              ) : (
                rejectedAssistants.map((assistant) => (
                  <div key={assistant.id} className="flex items-center justify-between p-2 rounded-md bg-destructive/5 border border-destructive/10">
                    <div className="flex items-center space-x-2">
                      <Avatar className="h-6 w-6">
                        <AvatarImage src={assistant.profileImage} />
                        <AvatarFallback className="text-xs">
                          {assistant.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-xs font-medium">{assistant.name}</p>
                        <p className="text-xs text-muted-foreground">Paralelo {assistant.paralelo}</p>
                      </div>
                    </div>
                    <Badge className={`text-xs ${getStatusColor(assistant.status)}`}>
                      {getStatusIcon(assistant.status)}
                    </Badge>
                  </div>
                ))
              )}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}