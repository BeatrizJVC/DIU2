import { useState, useMemo } from 'react';
import { Assistant, Subject } from '@/types/assistant';
import { mockAssistants, mockSubjects } from '@/data/mockData';
import { AssistantCard } from '@/components/AssistantCard';
import { AssistantHistoryModal } from '@/components/AssistantHistoryModal';
import { CollapsibleFilters } from '@/components/CollapsibleFilters';
import { SelectedAssistants } from '@/components/SelectedAssistants';
import { SubjectSelector } from '@/components/SubjectSelector';
import { AssistantStatusTabs } from '@/components/AssistantStatusTabs';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import utfsmLogo from '@/assets/utfsm-logo.png';
import {
  GraduationCap,
  BookOpen,
  Calendar,
  User,
  Users,
  Clock,
  Star
} from 'lucide-react';

interface FiltersState {
  search: string;
  type: 'A' | 'B' | 'C' | 'all';
  year: string;
  onlyAvailable: boolean;
}

const Index = () => {
  const [assistants, setAssistants] = useState<Assistant[]>(mockAssistants);
  const [selectedAssistant, setSelectedAssistant] = useState<Assistant | null>(null);
  const [historyModalOpen, setHistoryModalOpen] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [filters, setFilters] = useState<FiltersState>({
    search: '',
    type: 'all',
    year: 'all',
    onlyAvailable: false,
  });
  
  const [selectionOrder, setSelectionOrder] = useState<number>(1);
  
  const { toast } = useToast();

  // Filter and sort assistants based on current filters and selected subject
  const filteredAssistants = useMemo(() => {
    let filtered = assistants.filter(assistant => {
      // Search filter
      if (filters.search) {
        const searchTerm = filters.search.toLowerCase();
        const matchesSearch = 
          assistant.name.toLowerCase().includes(searchTerm) ||
          assistant.email.toLowerCase().includes(searchTerm) ||
          assistant.studentId.toLowerCase().includes(searchTerm);
        if (!matchesSearch) return false;
      }

      // Type filter
      if (filters.type !== 'all' && assistant.type !== filters.type) {
        return false;
      }

      // Year filter
      if (filters.year !== 'all' && assistant.year.toString() !== filters.year) {
        return false;
      }


      return true;
    });

    // Sort assistants: prioritize those with experience in selected subject
    if (selectedSubject) {
      filtered.sort((a, b) => {
        const aHasExperience = a.experience.some(exp => exp.subject === selectedSubject.name);
        const bHasExperience = b.experience.some(exp => exp.subject === selectedSubject.name);
        
        if (aHasExperience && !bHasExperience) return -1;
        if (!aHasExperience && bHasExperience) return 1;
        
        // If both have experience or both don't, sort by GPA descending
        return b.gpa - a.gpa;
      });
    }

    return filtered;
  }, [assistants, filters, selectedSubject]);

  const selectedAssistants = assistants
    .filter(a => a.isSelected)
    .sort((a, b) => (a.selectionOrder || 0) - (b.selectionOrder || 0));

  const handleSelectAssistant = (id: string) => {
    setAssistants(prev => prev.map(assistant => {
      if (assistant.id === id) {
        const newIsSelected = !assistant.isSelected;
        
        if (newIsSelected) {
          toast({
            title: "Ayudante seleccionado",
            description: `${assistant.name} ha sido agregado a la selección.`,
          });
        } else {
          toast({
            title: "Ayudante deseleccionado", 
            description: `${assistant.name} ha sido removido de la selección.`,
            variant: "destructive",
          });
        }
        
        return { 
          ...assistant, 
          isSelected: newIsSelected,
          selectionOrder: newIsSelected ? selectionOrder : undefined
        };
      }
      return assistant;
    }));
    
    if (assistants.find(a => a.id === id && !a.isSelected)) {
      setSelectionOrder(prev => prev + 1);
    }
  };

  const handleViewHistory = (assistant: Assistant) => {
    setSelectedAssistant(assistant);
    setHistoryModalOpen(true);
  };

  const handleRemoveAssistant = (id: string) => {
    handleSelectAssistant(id);
  };

  const handleConfirmSelection = () => {
    if (!selectedSubject) return;
    
    toast({
      title: "Selección confirmada",
      description: `Has seleccionado ${selectedAssistants.length} ayudantes para ${selectedSubject.name}.`,
    });
    
    // Here you would typically save to backend
    console.log('Selected assistants:', selectedAssistants);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-header text-white shadow-strong">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <img src={utfsmLogo} alt="Universidad Técnica Federico Santa María" className="h-12 w-auto" />
              <div>
                <h1 className="text-2xl font-bold mb-1">
                  Plataforma de Ayudantías Unificadas
                </h1>
                <p className="text-sm opacity-90">
                  Gestión de selección de ayudantes - Vista Profesor
                </p>
              </div>
            </div>
            <div className="text-right">
              <div className="flex items-center space-x-2 text-xs opacity-90">
                <User className="h-3 w-3" />
                <span>Prof. Carlos Mendoza</span>
              </div>
              <div className="flex items-center space-x-2 text-xs opacity-90">
                <Calendar className="h-3 w-3" />
                <span>Período Académico 2025 (test)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subject Selector */}
      <div className="container mx-auto px-4 py-3">
        <SubjectSelector
          subjects={mockSubjects}
          selectedSubject={selectedSubject}
          onSubjectChange={setSelectedSubject}
        />

        {selectedSubject && (
          <Card className="mb-4 shadow-soft">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <BookOpen className="h-5 w-5 text-primary" />
                  <div>
                    <h2 className="text-lg font-semibold">{selectedSubject.name}</h2>
                    <p className="text-xs text-muted-foreground font-normal">
                      Código: {selectedSubject.code}
                    </p>
                  </div>
                </div>
                <Badge className="bg-gradient-primary text-primary-foreground text-xs">
                  Máx. {selectedSubject.maxAssistants}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-sm">
              <div className="flex items-center space-x-1">
                <Users className="h-3 w-3 text-primary" />
                <span className="text-muted-foreground">Postulantes:</span>
                <span className="font-medium">{assistants.length}</span>
              </div>
              <div className="flex items-center space-x-1">
                <GraduationCap className="h-3 w-3 text-success" />
                <span className="text-muted-foreground">Seleccionados:</span>
                <span className="font-medium">{selectedAssistants.length}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Clock className="h-3 w-3 text-warning" />
                <span className="text-muted-foreground">Horas totales:</span>
                <span className="font-medium">
                  {selectedAssistants.reduce((sum, a) => sum + a.availableHours, 0)}h
                </span>
              </div>
              <div className="flex items-center space-x-1">
                <Star className="h-3 w-3 text-academic" />
                <span className="text-muted-foreground">Nota promedio:</span>
                <span className="font-medium">
                  {selectedAssistants.length > 0 
                    ? Math.round(selectedAssistants.reduce((sum, a) => sum + a.subjectGrade, 0) / selectedAssistants.length)
                    : '---'
                  }/100
                </span>
              </div>
            </div>
            </CardContent>
          </Card>
        )}

        {selectedSubject && (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
            {/* Main Content */}
            <div className="lg:col-span-3 space-y-4">
              {/* Assistants Grid */}
              <div>
                {filteredAssistants.length === 0 ? (
                <Card>
                  <CardContent className="py-8">
                    <div className="text-center text-muted-foreground">
                      <Users className="h-8 w-8 mx-auto mb-3 opacity-50" />
                      <h3 className="text-base font-medium mb-1">No se encontraron ayudantes</h3>
                      <p className="text-sm">Intenta ajustar los filtros de búsqueda</p>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-3">
                  {filteredAssistants.map((assistant) => (
                    <AssistantCard
                      key={assistant.id}
                      assistant={assistant}
                      onSelect={handleSelectAssistant}
                      onViewHistory={handleViewHistory}
                      isSelected={assistant.isSelected}
                      selectedSubject={selectedSubject?.name}
                    />
                  ))}
                </div>
              )}
            </div>

            </div>

            {/* Right Sidebar - Filters and Selected Assistants */}
            <div className="lg:col-span-1 space-y-4">
              <CollapsibleFilters
                filters={filters}
                onFiltersChange={setFilters}
                totalCount={assistants.length}
                filteredCount={filteredAssistants.length}
                selectedCount={selectedAssistants.length}
              />
              
              <AssistantStatusTabs assistants={assistants} />
              
              <SelectedAssistants
                selectedAssistants={selectedAssistants}
                maxAssistants={selectedSubject.maxAssistants}
                onRemoveAssistant={handleRemoveAssistant}
                onConfirmSelection={handleConfirmSelection}
              />
            </div>
          </div>
        )}
      </div>

      {/* History Modal */}
      <AssistantHistoryModal
        assistant={selectedAssistant}
        open={historyModalOpen}
        onClose={() => {
          setHistoryModalOpen(false);
          setSelectedAssistant(null);
        }}
      />
    </div>
  );
};

export default Index;
