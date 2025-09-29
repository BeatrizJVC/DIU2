import { Assistant } from '@/types/assistant';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import {
  Users,
  X,
  Check,
  AlertCircle,
  User,
  GraduationCap,
  Clock,
  BookOpen,
  Star
} from 'lucide-react';

interface SelectedAssistantsProps {
  selectedAssistants: Assistant[];
  maxAssistants: number;
  onRemoveAssistant: (id: string) => void;
  onConfirmSelection: () => void;
}

const getTypeColor = (type: Assistant['type']) => {
  switch (type) {
    case 'A':
      return 'bg-gradient-accent text-accent-foreground';
    case 'B':
      return 'bg-gradient-primary text-primary-foreground';
    case 'C':
      return 'bg-warning text-white';
    default:
      return 'bg-secondary text-secondary-foreground';
  }
};

export function SelectedAssistants({ 
  selectedAssistants, 
  maxAssistants, 
  onRemoveAssistant, 
  onConfirmSelection 
}: SelectedAssistantsProps) {
  const isOverLimit = selectedAssistants.length > maxAssistants;
  const totalHours = selectedAssistants.reduce((sum, assistant) => sum + assistant.availableHours, 0);
  
  return (
    <Card className="h-fit">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Users className="h-5 w-5 text-primary" />
            <span>Ayudantes Seleccionados</span>
          </div>
          <div className="flex items-center space-x-2">
            <Badge 
              variant={isOverLimit ? "destructive" : "secondary"}
              className="text-sm"
            >
              {selectedAssistants.length} / {maxAssistants}
            </Badge>
          </div>
        </CardTitle>
        
        {isOverLimit && (
          <div className="flex items-center space-x-2 text-destructive text-sm">
            <AlertCircle className="h-4 w-4" />
            <span>Has excedido el límite de {maxAssistants} ayudantes</span>
          </div>
        )}
      </CardHeader>

      <CardContent className="space-y-4">
        {selectedAssistants.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <Users className="h-12 w-12 mx-auto mb-3 opacity-50" />
            <p>No has seleccionado ayudantes</p>
            <p className="text-sm">Selecciona ayudantes de la lista</p>
          </div>
        ) : (
          <>
            {/* Summary */}
            <div className="bg-gradient-secondary rounded-lg p-4">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total horas:</span>
                  <div className="flex items-center space-x-1">
                    <Clock className="h-3 w-3 text-primary" />
                    <span className="font-medium">{totalHours}h</span>
                  </div>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Nota prom:</span>
                  <div className="flex items-center space-x-1">
                    <Star className="h-3 w-3 text-primary" />
                    <span className="font-medium">
                      {Math.round(selectedAssistants.reduce((sum, a) => sum + a.subjectGrade, 0) / selectedAssistants.length)}/100
                    </span>
                  </div>
                </div>
              </div>
              <div className="mt-3 flex justify-between text-sm">
                <span className="text-muted-foreground">Distribución:</span>
                <div className="flex space-x-1">
                  {['A', 'B', 'C'].map(type => {
                    const count = selectedAssistants.filter(a => a.type === type).length;
                    return count > 0 ? (
                      <Badge key={type} className={`text-xs ${getTypeColor(type as Assistant['type'])}`}>
                        {type}: {count}
                      </Badge>
                    ) : null;
                  })}
                </div>
              </div>
            </div>

            <Separator />

            {/* Selected Assistants List */}
            <div className="space-y-3">
              {selectedAssistants.map((assistant) => (
                <div
                  key={assistant.id}
                  className="flex items-center space-x-3 p-3 rounded-lg border bg-card hover:bg-accent/50 transition-colors"
                >
                  <Avatar className="h-10 w-10 border">
                    <AvatarImage src={assistant.profileImage} />
                    <AvatarFallback className="bg-gradient-secondary text-xs">
                      <User className="h-5 w-5" />
                    </AvatarFallback>
                  </Avatar>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2">
                      <p className="font-medium text-sm truncate">
                        {assistant.name}
                      </p>
                      <Badge className={`text-xs ${getTypeColor(assistant.type)}`}>
                        {assistant.type}
                      </Badge>
                    </div>
                    <div className="flex items-center space-x-3 text-xs text-muted-foreground">
                      <span className="flex items-center space-x-1">
                        <GraduationCap className="h-3 w-3" />
                        <span>{assistant.year}°</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Clock className="h-3 w-3" />
                        <span>{assistant.availableHours}h</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <BookOpen className="h-3 w-3" />
                        <span>{assistant.subjectGrade}/100</span>
                      </span>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Paralelo {assistant.paralelo}
                    </div>
                  </div>
                  
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onRemoveAssistant(assistant.id)}
                    className="h-8 w-8 p-0 text-muted-foreground hover:text-destructive"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>

            <Separator />

            {/* Actions */}
            <div className="space-y-3">
              <Button
                onClick={onConfirmSelection}
                disabled={selectedAssistants.length === 0 || isOverLimit}
                className="w-full bg-gradient-primary hover:opacity-90"
              >
                <Check className="h-4 w-4 mr-2" />
                Confirmar Selección
              </Button>
              
              {isOverLimit && (
                <p className="text-xs text-destructive text-center">
                  Debes remover {selectedAssistants.length - maxAssistants} ayudante(s) antes de confirmar
                </p>
              )}
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}