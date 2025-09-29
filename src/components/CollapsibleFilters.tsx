import { useState } from 'react';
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
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { 
  Search, 
  Filter, 
  RotateCcw, 
  GraduationCap,
  Users,
  ChevronDown,
  ChevronRight
} from 'lucide-react';

interface FiltersState {
  search: string;
  type: AssistantType | 'all';
  year: string;
  onlyAvailable: boolean;
}

interface CollapsibleFiltersProps {
  filters: FiltersState;
  onFiltersChange: (filters: FiltersState) => void;
  totalCount: number;
  filteredCount: number;
  selectedCount: number;
}

export function CollapsibleFilters({ 
  filters, 
  onFiltersChange, 
  totalCount, 
  filteredCount,
  selectedCount 
}: CollapsibleFiltersProps) {
  const [isOpen, setIsOpen] = useState(false);
  
  const handleFilterChange = (key: keyof FiltersState, value: any) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  const clearFilters = () => {
    onFiltersChange({
      search: '',
      type: 'all',
      year: 'all',
      onlyAvailable: false,
    });
  };

  const hasActiveFilters = filters.search !== '' || filters.type !== 'all' || filters.year !== 'all' || filters.onlyAvailable;

  return (
    <Card className="mb-4">
      <Collapsible open={isOpen} onOpenChange={setIsOpen}>
        <CollapsibleTrigger asChild>
          <CardHeader className="pb-2 cursor-pointer hover:bg-muted/50 transition-colors">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center space-x-2 text-sm">
                <Filter className="h-4 w-4 text-primary" />
                <span>Filtros</span>
                {hasActiveFilters && (
                  <Badge variant="secondary" className="text-xs">
                    Activos
                  </Badge>
                )}
              </CardTitle>
              {isOpen ? (
                <ChevronDown className="h-4 w-4 text-muted-foreground" />
              ) : (
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              )}
            </div>
            
            {/* Stats */}
            <div className="flex space-x-4 mt-2">
              <div className="flex items-center space-x-2">
                <Users className="h-3 w-3 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">
                  {filteredCount}/{totalCount} ayudantes
                </span>
              </div>
              {selectedCount > 0 && (
                <Badge className="bg-gradient-accent text-accent-foreground text-xs">
                  {selectedCount} seleccionados
                </Badge>
              )}
            </div>
          </CardHeader>
        </CollapsibleTrigger>
        
        <CollapsibleContent>
          <CardContent className="space-y-3 pt-0">
            <div className="flex justify-end">
              <Button
                variant="ghost"
                size="sm"
                onClick={clearFilters}
                className="text-muted-foreground hover:text-foreground text-xs h-7"
              >
                <RotateCcw className="h-3 w-3 mr-1" />
                Limpiar
              </Button>
            </div>

            {/* Search */}
            <div className="space-y-1">
              <Label htmlFor="search" className="text-xs font-medium">
                Buscar ayudante
              </Label>
              <div className="relative">
                <Search className="absolute left-2 top-2 h-3 w-3 text-muted-foreground" />
                <Input
                  id="search"
                  placeholder="Nombre, email o ID..."
                  value={filters.search}
                  onChange={(e) => handleFilterChange('search', e.target.value)}
                  className="pl-7 h-8 text-xs"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {/* Type Filter */}
              <div className="space-y-1">
                <Label className="text-xs font-medium">Tipo</Label>
                <Select
                  value={filters.type}
                  onValueChange={(value) => handleFilterChange('type', value)}
                >
                  <SelectTrigger className="h-8 text-xs">
                    <SelectValue placeholder="Todos" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos</SelectItem>
                    <SelectItem value="A">Tipo A</SelectItem>
                    <SelectItem value="B">Tipo B</SelectItem>
                    <SelectItem value="C">Tipo C</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Year Filter */}
              <div className="space-y-1">
                <Label className="text-xs font-medium flex items-center space-x-1">
                  <GraduationCap className="h-3 w-3" />
                  <span>Año</span>
                </Label>
                <Select
                  value={filters.year}
                  onValueChange={(value) => handleFilterChange('year', value)}
                >
                  <SelectTrigger className="h-8 text-xs">
                    <SelectValue placeholder="Todos" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos</SelectItem>
                    <SelectItem value="2">2° año</SelectItem>
                    <SelectItem value="3">3° año</SelectItem>
                    <SelectItem value="4">4° año</SelectItem>
                    <SelectItem value="5">5° año+</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </CollapsibleContent>
      </Collapsible>
    </Card>
  );
}