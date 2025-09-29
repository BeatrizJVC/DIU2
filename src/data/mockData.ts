import { Assistant, Subject } from '@/types/assistant';

export const mockSubjects: Subject[] = [
  {
    id: 'sub1',
    name: 'Programación Avanzada',
    code: 'IIC2233',
    professor: 'Dr. Carlos Mendoza',
    semester: 'Otoño',
    year: 2024,
    maxAssistants: 4,
    selectedAssistants: []
  },
  {
    id: 'sub2',
    name: 'Algoritmos y Estructuras de Datos',
    code: 'IIC2282',
    professor: 'Dr. Carlos Mendoza',
    semester: 'Otoño',
    year: 2024,
    maxAssistants: 3,
    selectedAssistants: []
  },
  {
    id: 'sub3',
    name: 'Bases de Datos',
    code: 'IIC2413',
    professor: 'Dr. Carlos Mendoza',
    semester: 'Primavera',
    year: 2024,
    maxAssistants: 2,
    selectedAssistants: []
  }
];

export const mockAssistants: Assistant[] = [
  {
    id: '1',
    name: 'María González Pérez',
    email: 'maria.gonzalez@usm.cl',
    studentId: '2021123456',
    type: 'A',
    gpa: 87,
    year: 4,
    major: 'Ingeniería Civil en Computación',
    phone: '+56 9 1234 5678',
    availableHours: 20,
    isSelected: false,
    subjectGrade: 85,
    paralelo: 1,
    status: 'Postulando',
    academicCredits: 28,
    studentStatus: 'Regular',
    applicationComment: 'Tengo amplia experiencia en programación avanzada y me interesa mucho ayudar a los estudiantes nuevos. He trabajado como ayudante anteriormente y creo que puedo aportar mucho al curso.',
    experience: [
      {
        subject: 'Programación Avanzada',
        semester: 'Otoño',
        year: 2023,
        performance: 'Excelente',
        professor: 'Dr. Carlos Mendoza',
        type: 'Contacto'
      },
      {
        subject: 'Programación Avanzada',
        semester: 'Primavera',
        year: 2022,
        performance: 'Muy Bueno',
        professor: 'Dr. Carlos Mendoza',
        type: 'Laboratorio'
      },
      {
        subject: 'Algoritmos y Estructuras de Datos',
        semester: 'Primavera',
        year: 2022,
        performance: 'Muy Bueno',
        professor: 'Dra. Ana López',
        type: 'Corrección'
      }
    ]
  },
  {
    id: '2',
    name: 'Juan Pablo Silva',
    email: 'juan.silva@usm.cl',
    studentId: '2022234567',
    type: 'B',
    gpa: 72,
    year: 3,
    major: 'Ingeniería Civil Industrial',
    phone: '+56 9 2345 6789',
    availableHours: 15,
    isSelected: true,
    subjectGrade: 70,
    paralelo: 2,
    status: 'Confirmado',
    selectionOrder: 1,
    academicCredits: 24,
    studentStatus: 'Regular',
    applicationComment: 'Aunque no tengo experiencia específica en esta materia, estoy muy motivado para aprender y ayudar. Mi trasfondo en ingeniería industrial me da una perspectiva diferente que creo puede ser útil.',
    experience: [
      {
        subject: 'Investigación de Operaciones',
        semester: 'Otoño',
        year: 2023,
        performance: 'Bueno',
        professor: 'Dr. Roberto Fuentes',
        type: 'Contacto'
      }
    ]
  },
  {
    id: '3',
    name: 'Sofía Ramírez Chen',
    email: 'sofia.ramirez@usm.cl',
    studentId: '2023345678',
    type: 'C',
    gpa: 68,
    year: 2,
    major: 'Ingeniería Civil en Computación',
    phone: '+56 9 3456 7890',
    availableHours: 10,
    isSelected: false,
    subjectGrade: 65,
    paralelo: 1,
    status: 'Postulando',
    academicCredits: 22,
    studentStatus: 'Riesgo académico',
    applicationComment: 'Es mi primera experiencia como ayudante, pero estoy muy comprometida con mis estudios y quiero ayudar a otros estudiantes que puedan estar pasando por dificultades similares.',
    experience: []
  },
  {
    id: '4',
    name: 'Diego Morales Ortiz',
    email: 'diego.morales@usm.cl',
    studentId: '2021456789',
    type: 'A',
    gpa: 92,
    year: 5,
    major: 'Ingeniería Civil Matemática',
    phone: '+56 9 4567 8901',
    availableHours: 25,
    isSelected: true,
    subjectGrade: 88,
    paralelo: 1,
    status: 'En espera de confirmación',
    selectionOrder: 2,
    academicCredits: 32,
    studentStatus: 'Regular',
    applicationComment: 'Mi formación en matemáticas me ha dado una base sólida para entender los fundamentos de la programación. He sido ayudante en múltiples cursos y me gusta el desafío de explicar conceptos complejos.',
    experience: [
      {
        subject: 'Cálculo III',
        semester: 'Primavera',
        year: 2023,
        performance: 'Excelente',
        professor: 'Dr. Fernando Torres',
        type: 'Laboratorio'
      },
      {
        subject: 'Álgebra Lineal',
        semester: 'Otoño',
        year: 2023,
        performance: 'Excelente',
        professor: 'Dra. Patricia Soto',
        type: 'Corrección'
      }
    ]
  },
  {
    id: '5',
    name: 'Valentina Torres López',
    email: 'valentina.torres@usm.cl',
    studentId: '2022567890',
    type: 'B',
    gpa: 78,
    year: 3,
    major: 'Ingeniería Civil Química',
    phone: '+56 9 5678 9012',
    availableHours: 18,
    isSelected: false,
    subjectGrade: 75,
    paralelo: 2,
    status: 'Postulando',
    academicCredits: 26,
    studentStatus: 'Regular',
    applicationComment: 'Aunque mi carrera es química, me fascina la programación y creo que puedo aportar una perspectiva interdisciplinaria. Tengo experiencia previa como ayudante.',
    experience: [
      {
        subject: 'Termodinámica',
        semester: 'Otoño',
        year: 2023,
        performance: 'Muy Bueno',
        professor: 'Dr. Miguel Vargas',
        type: 'Contacto'
      }
    ]
  },
  {
    id: '6',
    name: 'Andrés Castillo Ruiz',
    email: 'andres.castillo@usm.cl',
    studentId: '2023678901',
    type: 'C',
    gpa: 66,
    year: 2,
    major: 'Ingeniería Civil Industrial',
    phone: '+56 9 6789 0123',
    availableHours: 12,
    isSelected: false,
    subjectGrade: 62,
    paralelo: 1,
    status: 'Postulando',
    academicCredits: 20,
    studentStatus: 'Riesgo académico',
    applicationComment: 'Necesito mejorar mis habilidades de programación y creo que ser ayudante me ayudará a reforzar mis conocimientos mientras ayudo a otros.',
    experience: []
  },
  {
    id: '7',
    name: 'Camila Herrera Soto',
    email: 'camila.herrera@usm.cl',
    studentId: '2020987654',
    type: 'A',
    gpa: 89,
    year: 5,
    major: 'Ingeniería Civil en Computación',
    phone: '+56 9 7890 1234',
    availableHours: 22,
    isSelected: false,
    subjectGrade: 92,
    paralelo: 1,
    status: 'Postulando',
    academicCredits: 30,
    studentStatus: 'Regular',
    applicationComment: 'He sido ayudante en varios cursos anteriormente y siempre he recibido excelentes evaluaciones. Me apasiona enseñar y ayudar a los estudiantes a superar sus dificultades.',
    experience: [
      {
        subject: 'Programación Avanzada',
        semester: 'Primavera',
        year: 2023,
        performance: 'Excelente',
        professor: 'Dr. Carlos Mendoza',
        type: 'Contacto'
      },
      {
        subject: 'Programación Avanzada',
        semester: 'Otoño',
        year: 2022,
        performance: 'Muy Bueno',
        professor: 'Dr. Carlos Mendoza',
        type: 'Laboratorio'
      },
      {
        subject: 'Bases de Datos',
        semester: 'Otoño',
        year: 2023,
        performance: 'Excelente',
        professor: 'Dr. Carlos Mendoza',
        type: 'Corrección'
      }
    ]
  },
  {
    id: '8',
    name: 'Ricardo Peña Moreno',
    email: 'ricardo.pena@usm.cl',
    studentId: '2021876543',
    type: 'B',
    gpa: 76,
    year: 4,
    major: 'Ingeniería Civil en Computación',
    phone: '+56 9 8901 2345',
    availableHours: 16,
    isSelected: false,
    subjectGrade: 82,
    paralelo: 2,
    status: 'Postulando',
    academicCredits: 27,
    studentStatus: 'Regular',
    applicationComment: 'Tengo experiencia en algoritmos y estructuras de datos, y me gustaría expandir mi conocimiento ayudando en programación avanzada.',
    experience: [
      {
        subject: 'Algoritmos y Estructuras de Datos',
        semester: 'Otoño',
        year: 2023,
        performance: 'Muy Bueno',
        professor: 'Dr. Carlos Mendoza',
        type: 'Laboratorio'
      }
    ]
  },
  {
    id: '9',
    name: 'Isabella Vargas Cruz',
    email: 'isabella.vargas@usm.cl',
    studentId: '2022765432',
    type: 'C',
    gpa: 71,
    year: 3,
    major: 'Ingeniería Civil Matemática',
    phone: '+56 9 9012 3456',
    availableHours: 14,
    isSelected: false,
    subjectGrade: 68,
    paralelo: 1,
    status: 'Postulando',
    academicCredits: 23,
    studentStatus: 'Regular',
    applicationComment: 'Mi formación matemática me permite entender los aspectos teóricos de la programación. Aunque no tengo experiencia previa, estoy muy motivada.',
    experience: []
  },
  {
    id: '10',
    name: 'Sebastián Lagos Díaz',
    email: 'sebastian.lagos@usm.cl',
    studentId: '2020654321',
    type: 'A',
    gpa: 85,
    year: 5,
    major: 'Ingeniería Civil Industrial',
    phone: '+56 9 0123 4567',
    availableHours: 20,
    isSelected: false,
    subjectGrade: 86,
    paralelo: 2,
    status: 'Postulando',
    academicCredits: 29,
    studentStatus: 'Regular',
    applicationComment: 'He trabajado con bases de datos anteriormente y quiero ampliar mis conocimientos a programación avanzada. Creo que mi experiencia en industrial aporta una visión práctica.',
    experience: [
      {
        subject: 'Bases de Datos',
        semester: 'Primavera',
        year: 2022,
        performance: 'Muy Bueno',
        professor: 'Dr. Carlos Mendoza',
        type: 'Contacto'
      }
    ]
  },
  {
    id: '11',
    name: 'Fernanda Muñoz Ruiz',
    email: 'fernanda.munoz@usm.cl',
    studentId: '2022345123',
    type: 'B',
    gpa: 74,
    year: 3,
    major: 'Ingeniería Civil en Computación',
    phone: '+56 9 1234 5670',
    availableHours: 18,
    isSelected: false,
    subjectGrade: 78,
    paralelo: 1,
    status: 'Postulando',
    academicCredits: 25,
    studentStatus: 'Regular',
    applicationComment: 'Tengo experiencia previa como ayudante en programación avanzada y me gustaría continuar ayudando en este curso que me parece fundamental.',
    experience: [
      {
        subject: 'Programación Avanzada',
        semester: 'Otoño',
        year: 2023,
        performance: 'Bueno',
        professor: 'Dr. Carlos Mendoza',
        type: 'Corrección'
      }
    ]
  },
  {
    id: '12',
    name: 'Cristóbal Núñez Parra',
    email: 'cristobal.nunez@usm.cl',
    studentId: '2023456234',
    type: 'C',
    gpa: 69,
    year: 2,
    major: 'Ingeniería Civil Matemática',
    phone: '+56 9 2345 6781',
    availableHours: 12,
    isSelected: false,
    subjectGrade: 58,
    paralelo: 2,
    status: 'Postulando',
    academicCredits: 19,
    studentStatus: 'Riesgo académico',
    applicationComment: 'Aunque mi nota no fue la mejor, creo que enseñar me ayudará a consolidar mis conocimientos y mejorar mi rendimiento académico.',
    experience: []
  },
  {
    id: '13',
    name: 'Paulina Espinoza Vera',
    email: 'paulina.espinoza@usm.cl',
    studentId: '2021567345',
    type: 'A',
    gpa: 88,
    year: 4,
    major: 'Ingeniería Civil en Computación',
    phone: '+56 9 3456 7892',
    availableHours: 22,
    isSelected: false,
    subjectGrade: 91,
    paralelo: 1,
    status: 'Postulando',
    academicCredits: 31,
    studentStatus: 'Regular',
    applicationComment: 'Tengo amplia experiencia como ayudante y excelentes calificaciones. Me especializo en algoritmos y estructuras de datos, y me encanta resolver problemas complejos.',
    experience: [
      {
        subject: 'Algoritmos y Estructuras de Datos',
        semester: 'Primavera',
        year: 2023,
        performance: 'Excelente',
        professor: 'Dr. Carlos Mendoza',
        type: 'Laboratorio'
      },
      {
        subject: 'Bases de Datos',
        semester: 'Otoño',
        year: 2023,
        performance: 'Muy Bueno',
        professor: 'Dr. Carlos Mendoza',
        type: 'Contacto'
      }
    ]
  },
  {
    id: '14',
    name: 'Matías Godoy Reyes',
    email: 'matias.godoy@usm.cl',
    studentId: '2022678456',
    type: 'B',
    gpa: 71,
    year: 3,
    major: 'Ingeniería Civil Industrial',
    phone: '+56 9 4567 8903',
    availableHours: 16,
    isSelected: false,
    subjectGrade: 73,
    paralelo: 2,
    status: 'Postulando',
    academicCredits: 24,
    studentStatus: 'Regular',
    applicationComment: 'Es mi primera experiencia como ayudante, pero estoy muy motivado. Creo que mi perspectiva desde la ingeniería industrial puede aportar valor al curso.',
    experience: []
  },
  {
    id: '15',
    name: 'Javiera Contreras Soto',
    email: 'javiera.contreras@usm.cl',
    studentId: '2023789567',
    type: 'C',
    gpa: 65,
    year: 2,
    major: 'Ingeniería Civil Química',
    phone: '+56 9 5678 9014',
    availableHours: 10,
    isSelected: false,
    subjectGrade: 60,
    paralelo: 1,
    status: 'Postulando',
    academicCredits: 18,
    studentStatus: 'Riesgo académico',
    applicationComment: 'Aunque mi rendimiento no ha sido el mejor, creo que ser ayudante me motivará a mejorar y me dará la oportunidad de reforzar mis conocimientos.',
    experience: []
  },
  {
    id: '16',
    name: 'Ignacio Paredes Molina',
    email: 'ignacio.paredes@usm.cl',
    studentId: '2020890678',
    type: 'A',
    gpa: 90,
    year: 5,
    major: 'Ingeniería Civil en Computación',
    phone: '+56 9 6789 0125',
    availableHours: 24,
    isSelected: false,
    subjectGrade: 89,
    paralelo: 1,
    status: 'Postulando',
    academicCredits: 33,
    studentStatus: 'Regular',
    applicationComment: 'Tengo experiencia previa como ayudante en programación avanzada y siempre he recibido excelentes evaluaciones de los estudiantes y profesores.',
    experience: [
      {
        subject: 'Programación Avanzada',
        semester: 'Primavera',
        year: 2022,
        performance: 'Excelente',
        professor: 'Dr. Carlos Mendoza',
        type: 'Contacto'
      }
    ]
  }
];