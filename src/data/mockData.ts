import { Assistant, Subject } from '@/types/assistant';

export const mockAssistants: Assistant[] = [
  {
    id: '1',
    name: 'María González Pérez',
    email: 'maria.gonzalez@uc.cl',
    studentId: '2021123456',
    type: 'A',
    gpa: 6.8,
    year: 4,
    major: 'Ingeniería Civil en Computación',
    phone: '+56 9 1234 5678',
    availableHours: 20,
    isSelected: false,
    skills: ['Python', 'Java', 'Algoritmos', 'Estructuras de Datos', 'Machine Learning'],
    languages: ['Español', 'Inglés', 'Francés'],
    experience: [
      {
        subject: 'Programación Avanzada',
        semester: 'Otoño',
        year: 2023,
        performance: 'Excelente',
        professor: 'Dr. Carlos Mendoza'
      },
      {
        subject: 'Algoritmos y Estructuras de Datos',
        semester: 'Primavera',
        year: 2022,
        performance: 'Muy Bueno',
        professor: 'Dra. Ana López'
      }
    ]
  },
  {
    id: '2',
    name: 'Juan Pablo Silva',
    email: 'juan.silva@uc.cl',
    studentId: '2022234567',
    type: 'B',
    gpa: 6.2,
    year: 3,
    major: 'Ingeniería Civil Industrial',
    phone: '+56 9 2345 6789',
    availableHours: 15,
    isSelected: true,
    skills: ['Excel', 'Optimización', 'Estadística', 'R', 'Power BI'],
    languages: ['Español', 'Inglés'],
    experience: [
      {
        subject: 'Investigación de Operaciones',
        semester: 'Otoño',
        year: 2023,
        performance: 'Bueno',
        professor: 'Dr. Roberto Fuentes'
      }
    ]
  },
  {
    id: '3',
    name: 'Sofía Ramírez Chen',
    email: 'sofia.ramirez@uc.cl',
    studentId: '2023345678',
    type: 'C',
    gpa: 5.8,
    year: 2,
    major: 'Ingeniería Civil en Computación',
    phone: '+56 9 3456 7890',
    availableHours: 10,
    isSelected: false,
    skills: ['Python', 'JavaScript', 'HTML/CSS', 'Git'],
    languages: ['Español', 'Inglés', 'Mandarín'],
    experience: []
  },
  {
    id: '4',
    name: 'Diego Morales Ortiz',
    email: 'diego.morales@uc.cl',
    studentId: '2021456789',
    type: 'A',
    gpa: 7.0,
    year: 5,
    major: 'Ingeniería Civil Matemática',
    phone: '+56 9 4567 8901',
    availableHours: 25,
    isSelected: true,
    skills: ['Matlab', 'Python', 'Cálculo', 'Álgebra Lineal', 'Análisis Numérico'],
    languages: ['Español', 'Inglés', 'Alemán'],
    experience: [
      {
        subject: 'Cálculo III',
        semester: 'Primavera',
        year: 2023,
        performance: 'Excelente',
        professor: 'Dr. Fernando Torres'
      },
      {
        subject: 'Álgebra Lineal',
        semester: 'Otoño',
        year: 2023,
        performance: 'Excelente',
        professor: 'Dra. Patricia Soto'
      }
    ]
  },
  {
    id: '5',
    name: 'Valentina Torres López',
    email: 'valentina.torres@uc.cl',
    studentId: '2022567890',
    type: 'B',
    gpa: 6.5,
    year: 3,
    major: 'Ingeniería Civil Química',
    phone: '+56 9 5678 9012',
    availableHours: 18,
    isSelected: false,
    skills: ['ChemCAD', 'Matlab', 'Termodinámica', 'Procesos', 'Laboratorio'],
    languages: ['Español', 'Inglés', 'Italiano'],
    experience: [
      {
        subject: 'Termodinámica',
        semester: 'Otoño',
        year: 2023,
        performance: 'Muy Bueno',
        professor: 'Dr. Miguel Vargas'
      }
    ]
  },
  {
    id: '6',
    name: 'Andrés Castillo Ruiz',
    email: 'andres.castillo@uc.cl',
    studentId: '2023678901',
    type: 'C',
    gpa: 5.9,
    year: 2,
    major: 'Ingeniería Civil Industrial',
    phone: '+56 9 6789 0123',
    availableHours: 12,
    isSelected: false,
    skills: ['Excel', 'PowerPoint', 'Estadística Básica'],
    languages: ['Español', 'Inglés'],
    experience: []
  }
];

export const mockSubject: Subject = {
  id: 'sub1',
  name: 'Programación Avanzada',
  code: 'IIC2233',
  professor: 'Dr. Carlos Mendoza',
  semester: 'Otoño',
  year: 2024,
  maxAssistants: 4,
  selectedAssistants: mockAssistants.filter(a => a.isSelected)
};