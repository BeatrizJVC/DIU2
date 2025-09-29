import { Assistant } from '@/types/assistant';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { CheckCircle, Clock, XCircle, HourglassIcon } from 'lucide-react';

interface AssistantStatusSectionProps {
  assistants: Assistant[];
}

const getStatusIcon = (status: Assistant['status']) => {
  switch (status) {
    case 'Postulando':
      return <HourglassIcon className="h-4 w-4" />;
    case 'En espera de confirmación':
      return <Clock className="h-4 w-4" />;
    case 'Confirmado':
      return <CheckCircle className="h-4 w-4" />;
    case 'Rechazado':
      return <XCircle className="h-4 w-4" />;
  }
};

const getStatusColor = (status: Assistant['status']) => {
  switch (status) {
    case 'Postulando':
      return 'bg-muted text-muted-foreground';
    case 'En espera de confirmación':
      return 'bg-warning/20 text-warning-foreground';
    case 'Confirmado':
      return 'bg-success/20 text-success-foreground';
    case 'Rechazado':
      return 'bg-destructive/20 text-destructive-foreground';
  }
};

export function AssistantStatusSection({ assistants }: AssistantStatusSectionProps) {
  const confirmedAssistants = assistants.filter(a => a.status === 'Confirmado' || a.status === 'En espera de confirmación');
  
  if (confirmedAssistants.length === 0) {
    return null;
  }

  return (
    <Card className="mb-4">
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium">
          Ayudantes Confirmados ({confirmedAssistants.length})
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {confirmedAssistants.map((assistant) => (
          <div key={assistant.id} className="flex items-center justify-between py-2 border-b border-border/50 last:border-0">
            <div className="flex items-center space-x-2">
              <Avatar className="h-6 w-6">
                <AvatarFallback className="text-xs">
                  {assistant.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="text-xs font-medium">{assistant.name}</p>
                <p className="text-xs text-muted-foreground">Paralelo {assistant.paralelo}</p>
              </div>
            </div>
            <Badge className={`text-xs ${getStatusColor(assistant.status)}`}>
              <div className="flex items-center space-x-1">
                {getStatusIcon(assistant.status)}
                <span>{assistant.status}</span>
              </div>
            </Badge>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}