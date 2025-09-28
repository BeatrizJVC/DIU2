import { AssistantType } from '@/types/assistant';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  Filter, 
  RotateCcw, 
  GraduationCap,
  Star,
  Users
} from 'lucide-react';

interface FiltersState {
  search: string;
  type: AssistantType | 'all';
  year: string;
  minGPA: string;
  onlyAvailable: boolean;
}

interface AssistantFiltersProps {
  filters: FiltersState;
  onFiltersChange: (filters: FiltersState) => void;
  totalCount: number;
  filteredCount: number;
  selectedCount: number;
}

export function AssistantFilters({ 
  filters, 
  onFiltersChange, 
  totalCount, 
  filteredCount,
  selectedCount 
}: AssistantFiltersProps) {
  
  const handleFilterChange = (key: keyof FiltersState, value: any) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  const clearFilters = () => {
    onFiltersChange({
      search: '',
      type: 'all',
      year: 'all',
      minGPA: '',
      onlyAvailable: false,
    });
  };

  return (
    <Card>
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center space-x-2">
            <Filter className="h-5 w-5 text-primary" />
            <span>Filtros de Búsqueda</span>
          </CardTitle>
          <Button
            variant="ghost"
            size="sm"
            onClick={clearFilters}
            className="text-muted-foreground hover:text-foreground"
          >
            <RotateCcw className="h-4 w-4 mr-2" />
            Limpiar
          </Button>
        </div>
        
        {/* Stats */}
        <div className="flex space-x-4 mt-4">
          <div className="flex items-center space-x-2">
            <Users className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">
              Mostrando {filteredCount} de {totalCount} ayudantes
            </span>
          </div>
          {selectedCount > 0 && (
            <Badge className="bg-gradient-accent text-accent-foreground">
              {selectedCount} seleccionados
            </Badge>
          )}
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Search */}
        <div className="space-y-2">
          <Label htmlFor="search" className="text-sm font-medium">
            Buscar ayudante
          </Label>
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              id="search"
              placeholder="Nombre, email o ID de estudiante..."
              value={filters.search}
              onChange={(e) => handleFilterChange('search', e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Type Filter */}
          <div className="space-y-2">
            <Label className="text-sm font-medium">Tipo de ayudante</Label>
            <Select
              value={filters.type}
              onValueChange={(value) => handleFilterChange('type', value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Seleccionar tipo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los tipos</SelectItem>
                <SelectItem value="A">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 rounded-full bg-gradient-accent"></div>
                    <span>Tipo A - Alta experiencia</span>
                  </div>
                </SelectItem>
                <SelectItem value="B">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 rounded-full bg-gradient-primary"></div>
                    <span>Tipo B - Experiencia media</span>
                  </div>
                </SelectItem>
                <SelectItem value="C">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 rounded-full bg-warning"></div>
                    <span>Tipo C - Poca experiencia</span>
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Year Filter */}
          <div className="space-y-2">
            <Label className="text-sm font-medium flex items-center space-x-1">
              <GraduationCap className="h-4 w-4" />
              <span>Año de carrera</span>
            </Label>
            <Select
              value={filters.year}
              onValueChange={(value) => handleFilterChange('year', value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Año" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los años</SelectItem>
                <SelectItem value="2">2° año</SelectItem>
                <SelectItem value="3">3° año</SelectItem>
                <SelectItem value="4">4° año</SelectItem>
                <SelectItem value="5">5° año o más</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* GPA Filter */}
          <div className="space-y-2">
            <Label htmlFor="minGPA" className="text-sm font-medium flex items-center space-x-1">
              <Star className="h-4 w-4" />
              <span>PGA mínimo</span>
            </Label>
            <Input
              id="minGPA"
              type="number"
              step="0.1"
              min="1"
              max="7"
              placeholder="ej: 5.5"
              value={filters.minGPA}
              onChange={(e) => handleFilterChange('minGPA', e.target.value)}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}