"use client"

import { Label } from "@/components/ui/label"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  BookOpen,
  Users,
  Plus,
  FileText,
  BarChart3,
  Brain,
  Clock,
  Award,
  Target,
  Lightbulb,
  PenTool,
  BookMarked,
  ClipboardCheck,
  Download,
  Edit,
  Trash2,
  Eye,
  CheckCircle,
  XCircle,
  Star,
  MessageSquare,
  Camera,
} from "lucide-react"

interface Student {
  id: string
  firstName: string
  lastName: string
  grade: string
  language: "fr" | "ar"
  gender: "boy" | "girl"
  familySituation: "both_parents" | "single_parent" | "guardian" | "other"
  personalSituation: any
}

interface Teacher {
  id: string
  firstName: string
  lastName: string
  email: string
  subject: string
  language: "fr" | "ar"
}

interface GameResult {
  studentId: string
  studentName: string
  gameType: string
  score: number
  maxScore: number
  date: string
  grade: string
}

interface Question {
  id: string
  question: string
  options: string[]
  correctAnswer: number
  explanation?: string
}

interface CustomExercise {
  id: string
  title: string
  description: string
  grade: string
  type: "exercise" | "quiz"
  questions: Question[]
  createdBy: string
  createdAt: string
  isActive: boolean
}

interface Lesson {
  id: string
  title: string
  theory?: string
  tip?: string
  examples?: string[]
  exercises?: string[]
  pdfPath?: string
}

interface Unit {
  id: string
  title: string
  lessons: Lesson[]
}

interface Course {
  grade: string
  units: Unit[]
}

interface StudentWork {
  id: string
  studentId: string
  studentName: string
  exerciseId: string
  exerciseTitle: string
  answers: (number | null)[]
  score: number
  maxScore: number
  submittedAt: string
  correctedAt?: string
  teacherFeedback?: string
  grade: number // Note sur 20
}

interface TeacherDashboardProps {
  teacher: Teacher
  gameResults: GameResult[]
  customExercises: CustomExercise[]
  students: Student[]
  onAddCustomExercise: (exercise: Omit<CustomExercise, "id" | "createdAt">) => void
  onUpdateCustomExercise: (id: string, updates: Partial<CustomExercise>) => void
  onDeleteCustomExercise: (id: string) => void
  onLogout: () => void
}

export default function TeacherDashboard({
  teacher,
  gameResults,
  customExercises,
  students,
  onAddCustomExercise,
  onUpdateCustomExercise,
  onDeleteCustomExercise,
  onLogout,
}: TeacherDashboardProps) {
  const [currentView, setCurrentView] = useState<
    "home" | "exercises" | "results" | "create" | "courses" | "corrections"
  >("home")
  const [selectedGrade, setSelectedGrade] = useState("1")
  const [selectedUnit, setSelectedUnit] = useState("1")
  const [selectedLesson, setSelectedLesson] = useState<string | null>(null)
  const [correctionMode, setCorrectionMode] = useState<"view" | "correct">("view")
  const [selectedWork, setSelectedWork] = useState<StudentWork | null>(null)
  const [studentWorks, setStudentWorks] = useState<StudentWork[]>([])
  const [cameraActive, setCameraActive] = useState(false)

  const [newExercise, setNewExercise] = useState({
    title: "",
    description: "",
    grade: "",
    type: "exercise" as "exercise" | "quiz",
    questions: [] as Question[],
    isActive: true,
  })

  const [currentQuestion, setCurrentQuestion] = useState({
    question: "",
    options: ["", "", "", ""],
    correctAnswer: 0,
    explanation: "",
  })

  const translations = {
    fr: {
      welcome: "Bienvenue",
      dashboard: "Tableau de bord",
      exercises: "Exercices",
      results: "Résultats",
      courses: "Cours",
      corrections: "Corrections",
      createExercise: "Créer un exercice",
      logout: "Déconnexion",
      downloadResults: "Télécharger résultats",
      downloadPDF: "Télécharger PDF",
      totalStudents: "Élèves actifs",
      totalExercises: "Exercices créés",
      averageScore: "Score moyen",
      recentActivity: "Activité récente",
      createNew: "Créer nouveau",
      manageExercises: "Gérer les exercices",
      viewResults: "Voir les résultats",
      viewCourses: "Consulter les cours",
      correctExercises: "Corriger les exercices",
      exerciseTitle: "Titre de l'exercice",
      exerciseDescription: "Description",
      exerciseGrade: "Niveau",
      exerciseType: "Type",
      exercise: "Exercice",
      quiz: "Quiz",
      save: "Enregistrer",
      cancel: "Annuler",
      noResults: "Aucun résultat disponible",
      studentName: "Nom de l'élève",
      gameType: "Type de jeu",
      score: "Score",
      date: "Date",
      grade: "Niveau",
      addQuestion: "Ajouter une question",
      questionText: "Texte de la question",
      option: "Option",
      correctAnswer: "Réponse correcte",
      explanation: "Explication (optionnel)",
      publish: "Publier l'exercice",
      active: "Actif",
      inactive: "Inactif",
      questions: "Questions",
      theory: "Théorie",
      tip: "Astuce",
      examples: "Exemples",
      exercisesSection: "Exercices",
      unit: "Unité",
      lesson: "Leçon",
      selectGrade: "Sélectionner le niveau",
      selectUnit: "Sélectionner l'unité",
      selectLesson: "Sélectionner la leçon",
      viewLesson: "Voir la leçon",
      backToCourses: "Retour aux cours",
      programContent: "Contenu du programme",
      correctionPanel: "Panneau de correction",
      studentWork: "Travail de l'élève",
      teacherFeedback: "Commentaire du professeur",
      grade_1: "1ère année",
      grade_2: "2ème année",
      grade_3: "3ème année",
      grade_4: "4ème année",
      grade_5: "5ème année",
      grade_6: "6ème année",
      pendingCorrections: "Corrections en attente",
      correctedWorks: "Travaux corrigés",
      correctWork: "Corriger le travail",
      addFeedback: "Ajouter un commentaire",
      gradeOutOf20: "Note sur 20",
      submitCorrection: "Valider la correction",
      downloadCoursePDF: "Télécharger le cours en PDF",
      downloadCorrectionPDF: "Télécharger la correction en PDF",
      edit: "Modifier",
      delete: "Supprimer",
      view: "Voir",
      correct: "Correct",
      incorrect: "Incorrect",
      notAnswered: "Non répondu",
      cameraActivated: "Caméra activée pour surveillance",
    },
    ar: {
      welcome: "مرحباً",
      dashboard: "لوحة التحكم",
      exercises: "التمارين",
      results: "النتائج",
      courses: "الدروس",
      corrections: "التصحيحات",
      createExercise: "إنشاء تمرين",
      logout: "تسجيل الخروج",
      downloadResults: "تحميل النتائج",
      downloadPDF: "تحميل PDF",
      totalStudents: "الطلاب النشطون",
      totalExercises: "التمارين المُنشأة",
      averageScore: "المتوسط",
      recentActivity: "النشاط الأخير",
      createNew: "إنشاء جديد",
      manageExercises: "إدارة التمارين",
      viewResults: "عرض النتائج",
      viewCourses: "استعراض الدروس",
      correctExercises: "تصحيح التمارين",
      exerciseTitle: "عنوان التمرين",
      exerciseDescription: "الوصف",
      exerciseGrade: "المستوى",
      exerciseType: "النوع",
      exercise: "تمرين",
      quiz: "اختبار",
      save: "حفظ",
      cancel: "إلغاء",
      noResults: "لا توجد نتائج متاحة",
      studentName: "اسم الطالب",
      gameType: "نوع اللعبة",
      score: "النتيجة",
      date: "التاريخ",
      grade: "المستوى",
      addQuestion: "إضافة سؤال",
      questionText: "نص السؤال",
      option: "خيار",
      correctAnswer: "الإجابة الصحيحة",
      explanation: "التفسير (اختياري)",
      publish: "نشر التمرين",
      active: "نشط",
      inactive: "غير نشط",
      questions: "الأسئلة",
      theory: "النظرية",
      tip: "نصيحة",
      examples: "أمثلة",
      exercisesSection: "التمارين",
      unit: "الوحدة",
      lesson: "الدرس",
      selectGrade: "اختر المستوى",
      selectUnit: "اختر الوحدة",
      selectLesson: "اختر الدرس",
      viewLesson: "عرض الدرس",
      backToCourses: "العودة للدروس",
      programContent: "محتوى البرنامج",
      correctionPanel: "لوحة التصحيح",
      studentWork: "عمل الطالب",
      teacherFeedback: "تعليق المعلم",
      grade_1: "السنة الأولى",
      grade_2: "السنة الثانية",
      grade_3: "السنة الثالثة",
      grade_4: "السنة الرابعة",
      grade_5: "السنة الخامسة",
      grade_6: "السنة السادسة",
      pendingCorrections: "التصحيحات المعلقة",
      correctedWorks: "الأعمال المصححة",
      correctWork: "تصحيح العمل",
      addFeedback: "إضافة تعليق",
      gradeOutOf20: "الدرجة من 20",
      submitCorrection: "تأكيد التصحيح",
      downloadCoursePDF: "تحميل الدرس بصيغة PDF",
      downloadCorrectionPDF: "تحميل التصحيح بصيغة PDF",
      edit: "تعديل",
      delete: "حذف",
      view: "عرض",
      correct: "صحيح",
      incorrect: "خطأ",
      notAnswered: "لم يتم الإجابة",
      cameraActivated: "تم تفعيل الكاميرا للمراقبة",
    },
  }

  const t = translations[teacher.language]

  // Données des cours complets pour tous les niveaux avec PDF intégrés
  const coursesData: Course[] = [
    {
      grade: "1",
      units: [
        {
          id: "1",
          title: "Les nombres et le dénombrement",
          lessons: [
            {
              id: "1",
              title: "Les nombres de 0 à 5",
              theory:
                "Les chiffres de 0 à 5 représentent des quantités qu'on peut compter sur les doigts d'une main. Le chiffre 0 signifie « rien » ou « aucun objet ». Les chiffres 1, 2, 3, 4, 5 s'écrivent dans l'ordre et s'utilisent pour compter des objets concrets. Chaque chiffre correspond à une quantité précise d'objets.",
              tip: "Pour retenir le chiffre 0, pensez à un œuf : « O comme œuf, O comme zéro ». Pour les autres chiffres, comptez sur vos doigts en les levant un par un.",
              examples: [
                "Si vous avez 3 crayons sur la table, vous comptez : 1, 2, 3 crayons.",
                "Si vous retirez tous vos crayons de la table, vous avez 0 crayon.",
                "Dans un panier avec 5 pommes, vous comptez : 1, 2, 3, 4, 5 pommes.",
              ],
              exercises: [
                "Exercice 1 : Reliez chaque carte avec des dessins (0 à 5 objets) au chiffre correspondant.",
                "Exercice 2 : Tracez au crayon les chiffres 0, 1, 2, 3, 4, 5 trois fois chacun sur votre cahier.",
                "Exercice 3 : Coloriez exactement 4 étoiles parmi les 6 étoiles dessinées.",
                "Exercice 4 : Comptez les objets dans chaque groupe et écrivez le chiffre correspondant.",
              ],
              pdfPath: "/courses/cours1reprimiaire.pdf",
            },
            {
              id: "2",
              title: "Les nombres de 6 à 10",
              theory:
                "Après avoir appris les nombres de 0 à 5, nous continuons la suite numérique : 6, 7, 8, 9, 10. Ces nombres représentent des quantités plus grandes. On peut voir 6 comme 5 + 1, 7 comme 5 + 2, et ainsi de suite. Le nombre 10 est particulier car il marque la fin de la première dizaine.",
              tip: "Utilisez vos deux mains : vous avez 5 doigts sur une main et 5 sur l'autre, soit 10 doigts au total. Pour 6, montrez une main complète (5) plus un doigt de l'autre main.",
              examples: [
                "6 billes = 5 billes + 1 bille supplémentaire",
                "9 crayons = 5 crayons + 4 crayons supplémentaires",
                "10 doigts = 5 doigts de la main droite + 5 doigts de la main gauche",
              ],
              exercises: [
                "Exercice 1 : Utilisez des jetons pour faire deux tas de 5, puis ajoutez 2 jetons pour obtenir 7.",
                "Exercice 2 : Écrivez les nombres de 6 à 10 dans l'ordre sur votre ardoise.",
                "Exercice 3 : Coloriez 8 cases sur une grille de 10 cases.",
                "Exercice 4 : Comptez les objets et entourez le bon nombre parmi les choix proposés.",
              ],
              pdfPath: "/courses/cours1reprimiaire.pdf",
            },
            {
              id: "3",
              title: "Compter jusqu'à 20",
              theory:
                "Pour compter de 1 à 20, nous apprenons d'abord la comptine numérique jusqu'à 10, puis nous continuons : 11 (onze), 12 (douze), 13 (treize), 14 (quatorze), 15 (quinze), 16 (seize), 17 (dix-sept), 18 (dix-huit), 19 (dix-neuf), 20 (vingt). On peut regrouper les objets par paquets de 10 pour mieux visualiser les quantités.",
              tip: "Chantez la comptine numérique par groupes de 10 : « 1, 2, 3, 4, 5, 6, 7, 8, 9, 10 » puis « 11, 12, 13, 14, 15, 16, 17, 18, 19, 20 ».",
              examples: [
                "12 bonbons = un paquet de 10 bonbons + 2 bonbons supplémentaires",
                "17 cailloux = comptez jusqu'à 10 d'abord, puis ajoutez 7 cailloux",
                "20 perles = deux paquets de 10 perles chacun",
              ],
              exercises: [
                "Exercice 1 : Découpez une bande de 20 carrés et coloriez chaque carré en récitant la comptine.",
                "Exercice 2 : Groupez 20 perles en deux paquets de 10 et comptez-les.",
                "Exercice 3 : Écrivez la suite de nombres de 1 à 20 dans les cases du tableau.",
                "Exercice 4 : Complétez les nombres manquants dans la suite : 1, 2, _, 4, _, 6, 7, _, _, 10.",
              ],
              pdfPath: "/courses/cours1reprimiaire.pdf",
            },
          ],
        },
        {
          id: "2",
          title: "Introduction aux opérations",
          lessons: [
            {
              id: "4",
              title: "Comprendre l'addition comme réunion",
              theory:
                "L'addition consiste à réunir deux collections d'objets pour en former une seule plus grande. Par exemple, si tu as 3 pommes et qu'on t'en donne 2 de plus, tu peux les regrouper pour savoir combien tu en as au total. L'addition se note avec le signe + et le résultat s'appelle la somme.",
              tip: "Pour visualiser une addition, tracez un grand cercle sur votre table : placez d'abord les objets de la première collection, puis ajoutez ceux de la seconde à l'intérieur du même cercle.",
              examples: [
                "Si tu as 2 billes rouges et que tu ajoutes 3 billes bleues, tu obtiens 2 + 3 = 5 billes au total.",
                "4 gommes + 1 gomme = 5 gommes dans ta trousse.",
                "1 chat + 2 chats = 3 chats dans le jardin.",
              ],
              exercises: [
                "Exercice 1 : Regroupez 3 crayons rouges et 2 crayons bleus. Combien de crayons y a-t-il au total ?",
                "Exercice 2 : Dessinez 5 étoiles en deux étapes : d'abord 2 étoiles, puis 3 étoiles.",
                "Exercice 3 : Utilisez des cubes : placez 1 cube, puis ajoutez 4 cubes. Quel est le total ?",
                "Exercice 4 : Résolvez : 2 + 1 = ?, 3 + 2 = ?, 1 + 4 = ?",
              ],
              pdfPath: "/courses/cours1reprimiaire.pdf",
            },
            {
              id: "5",
              title: "Comprendre la soustraction comme retrait",
              theory:
                "La soustraction correspond à retirer une partie d'une collection. Si tu as 5 bonbons et que tu en manges 2, il te reste 5 − 2 = 3 bonbons. La soustraction se note avec le signe − et le résultat s'appelle la différence.",
              tip: "Tracez deux cercles : placez tous les objets dans le premier cercle, puis déplacez ceux à retirer dans le second cercle pour voir ce qui reste dans le premier.",
              examples: [
                "7 billes − 3 billes = 4 billes qui restent dans le cercle.",
                "6 feutres − 1 feutre = 5 feutres dans la boîte.",
                "5 oiseaux − 2 oiseaux qui s'envolent = 3 oiseaux sur la branche.",
              ],
              exercises: [
                "Exercice 1 : Retirez 2 cubes d'un tas de 5 cubes. Combien en reste-t-il ?",
                "Exercice 2 : Dessinez 4 cerises, barrez 1 cerise. Combien de cerises visibles ?",
                "Exercice 3 : Utilisez des jetons : 8 jetons, enlevez 3. Quel est le reste ?",
                "Exercice 4 : Résolvez : 5 − 2 = ?, 4 − 1 = ?, 6 − 3 = ?",
              ],
              pdfPath: "/courses/cours1reprimiaire.pdf",
            },
          ],
        },
      ],
    },
    {
      grade: "2",
      units: [
        {
          id: "1",
          title: "Nombres jusqu'à 100",
          lessons: [
            {
              id: "1",
              title: "Les nombres de 20 à 50",
              theory:
                "Après avoir maîtrisé les nombres jusqu'à 20, nous continuons avec les nombres de 20 à 50. Ces nombres s'écrivent avec deux chiffres : le chiffre des dizaines et le chiffre des unités. Par exemple, 23 = 2 dizaines + 3 unités. Il est important de comprendre cette décomposition pour bien manipuler ces nombres.",
              tip: "Utilisez des paquets de 10 objets pour visualiser les dizaines. 23, c'est 2 paquets de 10 plus 3 objets isolés.",
              examples: [
                "25 = 2 dizaines + 5 unités = 20 + 5",
                "34 = 3 dizaines + 4 unités = 30 + 4",
                "41 = 4 dizaines + 1 unité = 40 + 1",
              ],
              exercises: [
                "Exercice 1 : Décomposez les nombres en dizaines et unités : 27, 35, 42, 49.",
                "Exercice 2 : Écrivez le nombre qui correspond à : 3 dizaines + 7 unités.",
                "Exercice 3 : Rangez ces nombres dans l'ordre croissant : 28, 35, 22, 41, 30.",
                "Exercice 4 : Complétez la suite : 25, 26, _, 28, _, 30.",
              ],
              pdfPath: "/courses/cours2emeprimiaire.pdf",
            },
            {
              id: "2",
              title: "Les nombres de 50 à 100",
              theory:
                "Nous étendons maintenant notre connaissance jusqu'à 100. Le nombre 100 est particulier : c'est 10 dizaines ou 1 centaine. La compréhension de la valeur de position devient cruciale : dans 67, le 6 vaut 60 (6 dizaines) et le 7 vaut 7 (7 unités).",
              tip: "Pour bien comprendre 100, imaginez 10 paquets de 10 objets chacun. C'est exactement 100 objets !",
              examples: [
                "67 = 6 dizaines + 7 unités = 60 + 7",
                "89 = 8 dizaines + 9 unités = 80 + 9",
                "100 = 10 dizaines = 1 centaine",
              ],
              exercises: [
                "Exercice 1 : Reliez chaque nombre à sa décomposition en dizaines et unités.",
                "Exercice 2 : Écrivez le nombre qui vient juste avant et juste après un nombre donné.",
                "Exercice 3 : Rangez les nombres dans l'ordre croissant ou décroissant.",
                "Exercice 4 : Résolvez des problèmes simples impliquant des nombres jusqu'à 100.",
              ],
              pdfPath: "/courses/cours2emeprimiaire.pdf",
            },
          ],
        },
        {
          id: "2",
          title: "Opérations : addition et soustraction",
          lessons: [
            {
              id: "3",
              title: "Addition sans retenue",
              theory:
                "L'addition sans retenue est la plus simple. On additionne les unités entre elles, puis les dizaines entre elles. Si la somme des unités est inférieure à 10, il n'y a pas de retenue. On peut utiliser des colonnes pour aligner les chiffres.",
              tip: "Toujours commencer par additionner les chiffres de droite (les unités) !",
              examples: [
                "23 + 14 = ? (3+4=7, 2+1=3, donc 37)",
                "41 + 5 = ? (1+5=6, 4+0=4, donc 46)",
                "12 + 25 = ? (2+5=7, 1+2=3, donc 37)",
              ],
              exercises: [
                "Exercice 1 : Calculez les additions suivantes sans retenue : 32+15, 40+28, 51+7.",
                "Exercice 2 : Posez et effectuez les additions en colonnes.",
                "Exercice 3 : Résolvez des problèmes d'addition simples.",
                "Exercice 4 : Complétez les additions à trous.",
              ],
              pdfPath: "/courses/cours2emeprimiaire.pdf",
            },
            {
              id: "4",
              title: "Addition avec retenue",
              theory:
                "Quand la somme des unités est égale ou supérieure à 10, il faut faire une retenue. On écrit le chiffre des unités de la somme, et on retient la dizaine au-dessus de la colonne des dizaines. C'est une étape cruciale pour les calculs plus complexes.",
              tip: "N'oubliez jamais la retenue ! Elle se place au-dessus de la colonne suivante et doit être ajoutée.",
              examples: [
                "27 + 15 = ? (7+5=12, j'écris 2 et je retiens 1. 2+1+1(retenue)=4, donc 42)",
                "38 + 4 = ? (8+4=12, j'écris 2 et je retiens 1. 3+1(retenue)=4, donc 42)",
                "56 + 24 = ? (6+4=10, j'écris 0 et je retiens 1. 5+2+1(retenue)=8, donc 80)",
              ],
              exercises: [
                "Exercice 1 : Calculez les additions suivantes avec retenue : 18+23, 35+47, 69+12.",
                "Exercice 2 : Posez et effectuez les additions en colonnes avec retenue.",
                "Exercice 3 : Résolvez des problèmes d'addition avec retenue.",
                "Exercice 4 : Trouvez l'erreur dans les additions posées.",
              ],
              pdfPath: "/courses/cours2emeprimiaire.pdf",
            },
            {
              id: "5",
              title: "Soustraction sans retenue",
              theory:
                "La soustraction sans retenue est similaire à l'addition. On soustrait les unités entre elles, puis les dizaines entre elles. Il faut que le chiffre du haut soit toujours plus grand ou égal au chiffre du bas dans chaque colonne.",
              tip: "Commencez toujours par la droite (les unités) et vérifiez que le chiffre du haut est plus grand !",
              examples: [
                "45 - 23 = ? (5-3=2, 4-2=2, donc 22)",
                "78 - 6 = ? (8-6=2, 7-0=7, donc 72)",
                "39 - 19 = ? (9-9=0, 3-1=2, donc 20)",
              ],
              exercises: [
                "Exercice 1 : Calculez les soustractions suivantes sans retenue : 56-24, 87-3, 99-45.",
                "Exercice 2 : Posez et effectuez les soustractions en colonnes.",
                "Exercice 3 : Résolvez des problèmes de soustraction simples.",
                "Exercice 4 : Complétez les soustractions à trous.",
              ],
              pdfPath: "/courses/cours2emeprimiaire.pdf",
            },
            {
              id: "6",
              title: "Soustraction avec retenue",
              theory:
                "La soustraction avec retenue est plus complexe. Quand le chiffre du haut est plus petit que celui du bas, il faut 'casser' une dizaine de la colonne de gauche pour l'ajouter à la colonne actuelle. On ajoute 10 au chiffre du haut et on retire 1 au chiffre de la colonne de gauche.",
              tip: "La technique de la retenue est délicate, entraînez-vous beaucoup ! Pensez à ajouter 10 en haut et 1 en bas.",
              examples: [
                "42 - 15 = ? (2 est plus petit que 5. J'ajoute 10 à 2 -> 12. 12-5=7. Je retiens 1 à 1 -> 2. 4-2=2. Donc 27)",
                "50 - 28 = ? (0 est plus petit que 8. J'ajoute 10 à 0 -> 10. 10-8=2. Je retiens 1 à 2 -> 3. 5-3=2. Donc 22)",
                "63 - 7 = ? (3 est plus petit que 7. J'ajoute 10 à 3 -> 13. 13-7=6. Je retiens 1 à 0 -> 1. 6-1=5. Donc 56)",
              ],
              exercises: [
                "Exercice 1 : Calculez les soustractions suivantes avec retenue : 34-18, 61-25, 90-4.",
                "Exercice 2 : Posez et effectuez les soustractions en colonnes avec retenue.",
                "Exercice 3 : Résolvez des problèmes de soustraction avec retenue.",
                "Exercice 4 : Identifiez les erreurs dans les soustractions posées.",
              ],
              pdfPath: "/courses/cours2emeprimiaire.pdf",
            },
          ],
        },
      ],
    },
    {
      grade: "3",
      units: [
        {
          id: "1",
          title: "Nombres jusqu'à 1000",
          lessons: [
            {
              id: "1",
              title: "Les nombres de 100 à 500",
              theory:
                "Les nombres de 100 à 500 s'écrivent avec trois chiffres. Le premier chiffre à gauche représente les centaines. Par exemple, 123, c'est 1 centaine, 2 dizaines et 3 unités. Il est essentiel de bien comprendre la valeur de position des chiffres.",
              tip: "Pensez aux billets de banque : 100 euros, 200 euros, etc. Cela aide à visualiser les centaines.",
              examples: [
                "245 = deux centaines, quatre dizaines, cinq unités.",
                "300 = trois centaines.",
                "499 = quatre centaines, neuf dizaines, neuf unités.",
              ],
              exercises: [
                "Exercice 1 : Écrivez les nombres en chiffres et en lettres.",
                "Exercice 2 : Décomposez les nombres en centaines, dizaines et unités.",
                "Exercice 3 : Complétez les suites numériques.",
                "Exercice 4 : Comparez et rangez les nombres.",
              ],
              pdfPath: "/courses/cours3emeprimiaire.pdf",
            },
            {
              id: "2",
              title: "Les nombres de 500 à 1000",
              theory:
                "Nous allons jusqu'à 1000. Le nombre 1000 est la première unité de mille. Comprendre la structure des nombres à trois chiffres est fondamental pour les calculs futurs. On continue à travailler sur la valeur de position.",
              tip: "Le nombre 1000, c'est 10 centaines. Imaginez 10 paquets de 100.",
              examples: [
                "765 = sept centaines, six dizaines, cinq unités.",
                "901 = neuf centaines, zéro dizaine, une unité.",
                "1000 = une unité de mille.",
              ],
              exercises: [
                "Exercice 1 : Écrivez les nombres en chiffres et en lettres.",
                "Exercice 2 : Décomposez les nombres.",
                "Exercice 3 : Complétez les suites numériques.",
                "Exercice 4 : Comparez et rangez les nombres.",
              ],
              pdfPath: "/courses/cours3emeprimiaire.pdf",
            },
          ],
        },
        {
          id: "2",
          title: "Multiplication et Division",
          lessons: [
            {
              id: "3",
              title: "Introduction à la multiplication",
              theory:
                "La multiplication est une addition répétée. Par exemple, 3 x 4, c'est 3 + 3 + 3 + 3. Le signe de la multiplication est 'x'. Il est important d'apprendre les tables de multiplication par cœur.",
              tip: "Les tables de multiplication sont vos meilleures amies ! Apprenez-les par cœur, c'est la clé.",
              examples: [
                "2 x 5 = 10 (c'est 2+2+2+2+2)",
                "4 x 3 = 12 (c'est 4+4+4)",
                "10 x 1 = 10",
              ],
              exercises: [
                "Exercice 1 : Calculez les multiplications simples.",
                "Exercice 2 : Complétez les tables de multiplication.",
                "Exercice 3 : Résolvez des problèmes de multiplication.",
                "Exercice 4 : Écrivez l'addition répétée correspondant à une multiplication.",
              ],
              pdfPath: "/courses/cours3emeprimiaire.pdf",
            },
            {
              id: "4",
              title: "Introduction à la division",
              theory:
                "La division consiste à partager une quantité en parts égales. Par exemple, si tu as 10 bonbons à partager entre 2 amis, chacun aura 5 bonbons. Le signe de la division est ':' ou '/'. La division est l'opération inverse de la multiplication.",
              tip: "Pensez à la division comme à un partage équitable. Chaque part doit être la même.",
              examples: [
                "12 : 3 = 4 (si je partage 12 en 3 parts égales, chaque part a 4)",
                "20 : 5 = 4",
                "15 : 3 = 5",
              ],
              exercises: [
                "Exercice 1 : Calculez les divisions simples.",
                "Exercice 2 : Résolvez des problèmes de division.",
                "Exercice 3 : Trouvez le nombre manquant dans une division.",
                "Exercice 4 : Écrivez la multiplication correspondante à une division.",
              ],
              pdfPath: "/courses/cours3emeprimiaire.pdf",
            },
          ],
        },
      ],
    },
    {
      grade: "4",
      units: [
        {
          id: "1",
          title: "Nombres entiers et décimaux",
          lessons: [
            {
              id: "1",
              title: "Les grands nombres",
              theory:
                "Nous explorons les nombres au-delà de 1000, jusqu'aux dizaines de milliers. Il est crucial de comprendre la valeur de position de chaque chiffre dans ces grands nombres. On utilise des classes pour faciliter la lecture.",
              tip: "Pour lire un grand nombre, regroupez les chiffres par 3 à partir de la droite.",
              examples: [
                "12 345 : douze mille trois cent quarante-cinq.",
                "50 000 : cinquante mille.",
                "99 999 : quatre-vingt-dix-neuf mille neuf cent quatre-vingt-dix-neuf.",
              ],
              exercises: [
                "Exercice 1 : Lisez et écrivez des grands nombres.",
                "Exercice 2 : Décomposez des grands nombres.",
                "Exercice 3 : Comparez et rangez des grands nombres.",
                "Exercice 4 : Résolvez des problèmes avec des grands nombres.",
              ],
              pdfPath: "/courses/cours4emeprimiaire.pdf",
            },
            {
              id: "2",
              title: "Introduction aux nombres décimaux",
              theory:
                "Les nombres décimaux permettent d'exprimer des quantités plus précises que les nombres entiers. Ils comportent une partie entière et une partie décimale séparées par une virgule. La première position après la virgule représente les dixièmes, la seconde les centièmes.",
              tip: "La virgule sépare la partie entière de la partie décimale. 12,5 c'est 12 unités et 5 dixièmes.",
              examples: [
                "3,2 = 3 unités et 2 dixièmes",
                "15,75 = 15 unités, 7 dixièmes et 5 centièmes",
                "0,9 = 0 unité et 9 dixièmes",
              ],
              exercises: [
                "Exercice 1 : Écrivez des nombres décimaux en lettres.",
                "Exercice 2 : Placez des nombres décimaux sur une droite graduée.",
                "Exercice 3 : Comparez des nombres décimaux.",
                "Exercice 4 : Décomposez des nombres décimaux.",
              ],
              pdfPath: "/courses/cours4emeprimiaire.pdf",
            },
          ],
        },
        {
          id: "2",
          title: "Opérations avancées",
          lessons: [
            {
              id: "3",
              title: "Multiplication posée",
              theory:
                "La multiplication posée permet de calculer le produit de nombres à plusieurs chiffres. On multiplie chaque chiffre du multiplicateur par chaque chiffre du multiplicande, en décalant les résultats selon le rang.",
              tip: "N'oubliez pas les retenues et les zéros de décalage !",
              examples: [
                "23 x 4 = 92",
                "125 x 3 = 375",
                "45 x 12 = 540",
              ],
              exercises: [
                "Exercice 1 : Calculez des multiplications posées.",
                "Exercice 2 : Résolvez des problèmes de multiplication.",
                "Exercice 3 : Complétez des multiplications à trous.",
                "Exercice 4 : Vérifiez des multiplications.",
              ],
              pdfPath: "/courses/cours4emeprimiaire.pdf",
            },
            {
              id: "4",
              title: "Division posée",
              theory:
                "La division posée permet de diviser des nombres à plusieurs chiffres. On cherche combien de fois le diviseur est contenu dans le dividende, chiffre par chiffre, en partant de la gauche.",
              tip: "Procédez étape par étape, chiffre par chiffre, de gauche à droite.",
              examples: [
                "84 ÷ 4 = 21",
                "156 ÷ 3 = 52",
                "248 ÷ 8 = 31",
              ],
              exercises: [
                "Exercice 1 : Effectuez des divisions posées.",
                "Exercice 2 : Résolvez des problèmes de division.",
                "Exercice 3 : Vérifiez des divisions.",
                "Exercice 4 : Trouvez les erreurs dans des divisions.",
              ],
              pdfPath: "/courses/cours4emeprimiaire.pdf",
            },
          ],
        },
      ],
    },
    {
      grade: "5",
      units: [
        {
          id: "1",
          title: "Nombres entiers et opérations",
          lessons: [
            {
              id: "1",
              title: "Les grands nombres",
              theory:
                "Nous allons explorer les nombres au-delà de 1000, jusqu'aux millions et milliards. Il est crucial de comprendre la valeur de position de chaque chiffre dans ces grands nombres. On utilise des classes (unités, milliers, millions, milliards) pour faciliter la lecture.",
              tip: "Pour lire un grand nombre, regroupez les chiffres par 3 à partir de la droite. Chaque groupe correspond à une classe (unités simples, milliers, millions, etc.).",
              examples: [
                "1 234 567 : un million deux cent trente-quatre mille cinq cent soixante-sept.",
                "12 000 : douze mille.",
                "500 000 000 : cinq cents millions.",
              ],
              exercises: [
                "Exercice 1 : Lisez et écrivez des grands nombres.",
                "Exercice 2 : Décomposez des grands nombres.",
                "Exercice 3 : Comparez et rangez des grands nombres.",
                "Exercice 4 : Résolvez des problèmes avec des grands nombres.",
              ],
              pdfPath: "/courses/cours5emeprimiaire.pdf",
            },
            {
              id: "2",
              title: "Multiplication de nombres entiers",
              theory:
                "La multiplication de nombres entiers, surtout avec des nombres à plusieurs chiffres, nécessite de maîtriser la technique de la multiplication posée. On multiplie chaque chiffre du multiplicateur par chaque chiffre du multiplicande, en décalant les résultats.",
              tip: "N'oubliez pas les retenues et les zéros de décalage quand vous changez de rang de chiffre dans le multiplicateur !",
              examples: [
                "123 x 4 = 492.",
                "25 x 13 = 325.",
                "105 x 20 = 2100.",
              ],
              exercises: [
                "Exercice 1 : Calculez les multiplications posées.",
                "Exercice 2 : Résolvez des problèmes de multiplication.",
                "Exercice 3 : Complétez les multiplications à trous.",
                "Exercice 4 : Estimez le résultat d'une multiplication.",
              ],
              pdfPath: "/courses/cours5emeprimiaire.pdf",
            },
            {
              id: "3",
              title: "Division euclidienne",
              theory:
                "La division euclidienne est la division avec reste. On cherche combien de fois le diviseur est contenu dans le dividende, et quel est le reste. Le reste doit toujours être plus petit que le diviseur. Dividende = Diviseur x Quotient + Reste.",
              tip: "Pensez à la division comme à un partage. Combien de parts égales je peux faire, et combien il me reste ?",
              examples: [
                "17 divisé par 3 : quotient 5, reste 2 (17 = 3x5 + 2).",
                "25 divisé par 4 : quotient 6, reste 1 (25 = 4x6 + 1).",
                "30 divisé par 5 : quotient 6, reste 0 (30 = 5x6 + 0).",
              ],
              exercises: [
                "Exercice 1 : Effectuez des divisions euclidiennes.",
                "Exercice 2 : Résolvez des problèmes de division avec reste.",
                "Exercice 3 : Trouvez le dividende, le diviseur, le quotient ou le reste manquant.",
                "Exercice 4 : Vérifiez une division euclidienne.",
              ],
              pdfPath: "/courses/cours5emeprimiaire.pdf",
            },
          ],
        },
        {
          id: "2",
          title: "Fractions et nombres décimaux",
          lessons: [
            {
              id: "4",
              title: "Addition et soustraction de fractions",
              theory:
                "Pour additionner ou soustraire des fractions, elles doivent avoir le même dénominateur. Si ce n'est pas le cas, il faut les réduire au même dénominateur commun. Ensuite, on additionne ou soustrait les numérateurs et on garde le dénominateur commun.",
              tip: "Même dénominateur = même taille de parts. C'est comme additionner des pommes avec des pommes, pas des pommes avec des poires !",
              examples: [
                "1/4 + 2/4 = 3/4.",
                "1/2 + 1/4 = 2/4 + 1/4 = 3/4.",
                "3/5 - 1/5 = 2/5.",
              ],
              exercises: [
                "Exercice 1 : Calculez des additions et soustractions de fractions avec le même dénominateur.",
                "Exercice 2 : Calculez des additions et soustractions de fractions avec des dénominateurs différents.",
                "Exercice 3 : Résolvez des problèmes avec des fractions.",
                "Exercice 4 : Simplifiez le résultat des opérations.",
              ],
              pdfPath: "/courses/cours5emeprimiaire.pdf",
            },
            {
              id: "5",
              title: "Multiplication et division de nombres décimaux",
              theory:
                "Pour multiplier des nombres décimaux, on effectue la multiplication comme s'il n'y avait pas de virgule, puis on place la virgule dans le résultat en comptant le nombre total de chiffres après la virgule dans les nombres de départ. Pour diviser, on peut rendre le diviseur entier en multipliant les deux nombres par 10, 100, etc.",
              tip: "Pour la multiplication, comptez les chiffres après la virgule dans les deux nombres, et mettez le même nombre de chiffres après la virgule dans le résultat.",
              examples: [
                "2,5 x 3 = 7,5.",
                "1,2 x 0,5 = 0,60 = 0,6.",
                "10,5 : 0,5 = 105 : 5 = 21.",
              ],
              exercises: [
                "Exercice 1 : Calculez des multiplications de nombres décimaux.",
                "Exercice 2 : Calculez des divisions de nombres décimaux.",
                "Exercice 3 : Résolvez des problèmes avec des nombres décimaux.",
                "Exercice 4 : Estimez le résultat des opérations.",
              ],
              pdfPath: "/courses/cours5emeprimiaire.pdf",
            },
          ],
        },
      ],
    },
    {
      grade: "6",
      units: [
        {
          id: "1",
          title: "Nombres relatifs et opérations",
          lessons: [
            {
              id: "1",
              title: "Introduction aux nombres relatifs",
              theory:
                "Les nombres relatifs incluent les nombres positifs (plus grands que zéro) et les nombres négatifs (plus petits que zéro). Ils sont utilisés pour représenter des quantités avec une direction, comme les températures (-5°C) ou les altitudes (-10m sous le niveau de la mer). La droite numérique aide à les visualiser.",
              tip: "Imaginez une ligne de température : au-dessus de zéro, c'est positif ; en dessous, c'est négatif.",
              examples: [
                "-3 : moins trois",
                "+5 : plus cinq (ou simplement 5)",
                "0 : zéro (ni positif, ni négatif)",
              ],
              exercises: [
                "Exercice 1 : Placez des nombres relatifs sur une droite numérique.",
                "Exercice 2 : Comparez des nombres relatifs.",
                "Exercice 3 : Calculez la distance à zéro d'un nombre relatif.",
                "Exercice 4 : Résolvez des problèmes simples avec des nombres relatifs.",
              ],
              pdfPath: "/courses/cours6emeprimiaire.pdf",
            },
            {
              id: "2",
              title: "Addition et soustraction de nombres relatifs",
              theory:
                "Pour additionner ou soustraire des nombres relatifs, il faut faire attention aux signes. Si les signes sont les mêmes, on additionne les valeurs et on garde le signe. Si les signes sont différents, on soustrait la plus petite valeur de la plus grande et on prend le signe du nombre qui a la plus grande valeur absolue.",
              tip: "Pensez aux gains et aux pertes. Gagner 5 et perdre 3, c'est gagner 2. Perdre 5 et gagner 3, c'est perdre 2.",
              examples: [
                "(-3) + (-2) = -5.",
                "(+5) + (-3) = +2.",
                "(-7) - (-4) = (-7) + (+4) = -3.",
              ],
              exercises: [
                "Exercice 1 : Calculez des additions de nombres relatifs.",
                "Exercice 2 : Calculez des soustractions de nombres relatifs.",
                "Exercice 3 : Résolvez des problèmes avec des additions et soustractions de relatifs.",
                "Exercice 4 : Complétez les opérations à trous.",
              ],
              pdfPath: "/courses/cours6emeprimiaire.pdf",
            },
          ],
        },
        {
          id: "2",
          title: "Proportionnalité et pourcentages",
          lessons: [
            {
              id: "3",
              title: "Introduction à la proportionnalité",
              theory:
                "Deux grandeurs sont proportionnelles si l'on peut passer de l'une à l'autre en multipliant toujours par le même nombre, appelé coefficient de proportionnalité. Les tableaux de proportionnalité et les graphiques sont des outils utiles.",
              tip: "Si le double de l'un donne le double de l'autre, c'est proportionnel !",
              examples: [
                "Prix des pommes : 1kg = 2€, 2kg = 4€ (coefficient 2).",
                "Recette de cuisine : pour 2 personnes, 100g de farine ; pour 4 personnes, 200g de farine.",
                "Vitesse constante : si je roule à 50 km/h, en 1h je fais 50km, en 2h je fais 100km.",
              ],
              exercises: [
                "Exercice 1 : Identifiez les situations de proportionnalité.",
                "Exercice 2 : Complétez des tableaux de proportionnalité.",
                "Exercice 3 : Calculez le coefficient de proportionnalité.",
                "Exercice 4 : Résolvez des problèmes de proportionnalité.",
              ],
              pdfPath: "/courses/cours6emeprimiaire.pdf",
            },
            {
              id: "4",
              title: "Calcul de pourcentages",
              theory:
                "Un pourcentage est une fraction dont le dénominateur est 100. Il représente une proportion d'une quantité par rapport à un total de 100. Pour calculer un pourcentage d'une quantité, on multiplie la quantité par le pourcentage et on divise par 100.",
              tip: "'Pour cent' signifie 'sur 100'. 20% c'est 20 sur 100.",
              examples: [
                "20% de 50€ = (20/100) * 50 = 10€.",
                "50% de 100 pommes = 50 pommes.",
                "10% de 200 élèves = 20 élèves.",
              ],
              exercises: [
                "Exercice 1 : Calculez des pourcentages de quantités données.",
                "Exercice 2 : Résolvez des problèmes de pourcentages (réductions, augmentations).",
                "Exercice 3 : Convertissez des fractions et des nombres décimaux en pourcentages.",
                "Exercice 4 : Trouvez le pourcentage que représente une quantité par rapport à un total.",
              ],
              pdfPath: "/courses/cours6emeprimiaire.pdf",
            },
          ],
        },
      ],
    },
  ]

  // Fonction pour télécharger un PDF
  const downloadPDF = (content: string, filename: string) => {
    const element = document.createElement("a")
    const file = new Blob([content], { type: "text/plain" })
    element.href = URL.createObjectURL(file)
    element.download = filename
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  const downloadCoursePDF = (lesson: Lesson) => {
    if (lesson.pdfPath) {
      // Ouvrir le PDF dans un nouvel onglet
      window.open(lesson.pdfPath, '_blank')
    } else {
      // Fallback : créer un fichier texte avec le contenu du cours
      const content = `
COURS - ${lesson.title}

THÉORIE :
${lesson.theory}

ASTUCE :
${lesson.tip}

EXEMPLES :
${lesson.examples?.map((ex, i) => `${i + 1}. ${ex}`).join("\n")}

EXERCICES :
${lesson.exercises?.map((ex, i) => `${i + 1}. ${ex}`).join("\n")}
    `
      downloadPDF(content, `cours_${lesson.title.replace(/\s+/g, "_")}.txt`)
    }
  }

  const downloadCorrectionPDF = (work: StudentWork) => {
    const exercise = customExercises.find((ex) => ex.id === work.exerciseId)
    if (!exercise) return

    const content = `
CORRECTION - ${exercise.title}
Élève : ${work.studentName}
Date : ${new Date(work.submittedAt).toLocaleDateString()}
Score : ${work.score}/${work.maxScore}
Note : ${work.grade}/20

QUESTIONS ET RÉPONSES :
${exercise.questions.map((q, i) => `
${i + 1}. ${q.question}
Réponse de l'élève : ${work.answers[i] !== null ? q.options[work.answers[i]!] : "Non répondu"}
Réponse correcte : ${q.options[q.correctAnswer]}
${q.explanation ? `Explication : ${q.explanation}` : ""}
`).join("\n")}

${work.teacherFeedback ? `COMMENTAIRE DU PROFESSEUR :\n${work.teacherFeedback}` : ""}
    `
    downloadPDF(content, `correction_${work.studentName}_${exercise.title}.txt`)
  }

  // Nouvelle fonction pour télécharger les corrections globales
  const downloadGlobalCorrections = async (grade: string, language: string = teacher.language) => {
    try {
      const response = await fetch('/api/corrections', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          grade,
          language,
          type: 'single'
        }),
      });

      const data = await response.json();
      
      if (data.success) {
        // Ouvrir le PDF dans un nouvel onglet
        window.open(data.downloadUrl, '_blank');
      } else {
        alert('Erreur lors de la génération du PDF');
      }
    } catch (error) {
      console.error('Erreur:', error);
      alert('Erreur lors du téléchargement');
    }
  }

  // Fonction pour télécharger toutes les corrections
  const downloadAllCorrections = async (language: string = teacher.language) => {
    try {
      const response = await fetch('/api/corrections', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          language,
          type: 'all'
        }),
      });

      const data = await response.json();
      
      if (data.success) {
        // Ouvrir le PDF dans un nouvel onglet
        window.open(data.downloadUrl, '_blank');
      } else {
        alert('Erreur lors de la génération du PDF');
      }
    } catch (error) {
      console.error('Erreur:', error);
      alert('Erreur lors du téléchargement');
    }
  }

  const addQuestion = () => {
    if (currentQuestion.question && currentQuestion.options.every((opt) => opt.trim())) {
      const question: Question = {
        id: Date.now().toString(),
        question: currentQuestion.question,
        options: currentQuestion.options,
        correctAnswer: currentQuestion.correctAnswer,
        explanation: currentQuestion.explanation,
      }

      setNewExercise((prev) => ({
        ...prev,
        questions: [...prev.questions, question],
      }))

      setCurrentQuestion({
        question: "",
        options: ["", "", "", ""],
        correctAnswer: 0,
        explanation: "",
      })
    }
  }

  const removeQuestion = (questionId: string) => {
    setNewExercise((prev) => ({
      ...prev,
      questions: prev.questions.filter((q) => q.id !== questionId),
    }))
  }

  const handleCreateExercise = () => {
    if (newExercise.title && newExercise.description && newExercise.grade && newExercise.questions.length > 0) {
      onAddCustomExercise({
        title: newExercise.title,
        description: newExercise.description,
        grade: newExercise.grade,
        type: newExercise.type,
        questions: newExercise.questions,
        createdBy: teacher.id,
        isActive: newExercise.isActive,
      })

      setNewExercise({
        title: "",
        description: "",
        grade: "",
        type: "exercise",
        questions: [],
        isActive: true,
      })

      setCurrentView("exercises")
    }
  }

  const getCurrentCourse = () => {
    return coursesData.find((course) => course.grade === selectedGrade)
  }

  const getCurrentUnit = () => {
    const course = getCurrentCourse()
    return course?.units.find((unit) => unit.id === selectedUnit)
  }

  const getCurrentLesson = () => {
    const unit = getCurrentUnit()
    return unit?.lessons.find((lesson) => lesson.id === selectedLesson)
  }

  const handleCorrectWork = (work: StudentWork, grade: number, feedback: string) => {
    const updatedWork: StudentWork = {
      ...work,
      grade,
      teacherFeedback: feedback,
      correctedAt: new Date().toISOString(),
    }

    setStudentWorks((prev) => prev.map((w) => (w.id === work.id ? updatedWork : w)))
    setSelectedWork(null)
  }

  // Fonction pour activer la caméra lors d'un exercice/quiz
  const activateCamera = () => {
    setCameraActive(true)
    // Ici vous pourriez ajouter la logique pour activer réellement la caméra
    console.log("Caméra activée pour surveillance")
  }

  const renderHome = () => (
    <div className="space-y-6">
      {/* Welcome Section */}
      <Card className="bg-gradient-to-r from-green-600 to-blue-600 text-white border-0">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-2">
                {t.welcome}, {teacher.firstName}! 👨‍🏫
              </h2>
              <p className="text-green-100">Matière: {teacher.subject}</p>
            </div>
            <div className="text-6xl animate-bounce">📚</div>
          </div>
        </CardContent>
      </Card>

      {/* Camera Status */}
      {cameraActive && (
        <Card className="bg-red-100 border-red-300">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 text-red-700">
              <Camera className="h-5 w-5" />
              <span className="font-medium">{t.cameraActivated}</span>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-600 text-sm font-medium">{t.totalStudents}</p>
                <p className="text-3xl font-bold text-blue-900">{students.length}</p>
              </div>
              <Users className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-green-50 border-green-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-600 text-sm font-medium">{t.totalExercises}</p>
                <p className="text-3xl font-bold text-green-900">{customExercises.length}</p>
              </div>
              <FileText className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-purple-50 border-purple-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-600 text-sm font-medium">{t.averageScore}</p>
                <p className="text-3xl font-bold text-purple-900">
                  {gameResults.length > 0
                    ? Math.round(
                        gameResults.reduce((sum, result) => sum + (result.score / result.maxScore) * 100, 0) /
                          gameResults.length
                      )
                    : 0}
                  %
                </p>
              </div>
              <BarChart3 className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5" />
            Actions rapides
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Button
              onClick={() => setCurrentView("create")}
              className="h-20 flex flex-col items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700"
            >
              <Plus className="h-6 w-6" />
              <span className="text-sm">{t.createNew}</span>
            </Button>

            <Button
              onClick={() => setCurrentView("exercises")}
              variant="outline"
              className="h-20 flex flex-col items-center justify-center gap-2"
            >
              <Edit className="h-6 w-6" />
              <span className="text-sm">{t.manageExercises}</span>
            </Button>

            <Button
              onClick={() => setCurrentView("results")}
              variant="outline"
              className="h-20 flex flex-col items-center justify-center gap-2"
            >
              <Eye className="h-6 w-6" />
              <span className="text-sm">{t.viewResults}</span>
            </Button>

            <Button
              onClick={() => setCurrentView("courses")}
              variant="outline"
              className="h-20 flex flex-col items-center justify-center gap-2"
            >
              <BookOpen className="h-6 w-6" />
              <span className="text-sm">{t.viewCourses}</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            {t.recentActivity}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {gameResults.length > 0 ? (
            <div className="space-y-3">
              {gameResults
                .slice(0, 5)
                .map((result, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <div>
                        <p className="font-medium">{result.studentName}</p>
                        <p className="text-sm text-gray-600">{result.gameType}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">
                        {result.score}/{result.maxScore}
                      </p>
                      <p className="text-sm text-gray-600">{new Date(result.date).toLocaleDateString()}</p>
                    </div>
                  </div>
                ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-8">{t.noResults}</p>
          )}
        </CardContent>
      </Card>
    </div>
  )

  const renderExercises = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">{t.exercises}</h2>
        <Button onClick={() => setCurrentView("create")} className="bg-blue-600 hover:bg-blue-700">
          <Plus className="h-4 w-4 mr-2" />
          {t.createExercise}
        </Button>
      </div>

      <div className="grid gap-4">
        {customExercises.map((exercise) => (
          <Card key={exercise.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-lg font-semibold">{exercise.title}</h3>
                    <Badge variant={exercise.isActive ? "default" : "secondary"}>
                      {exercise.isActive ? t.active : t.inactive}
                    </Badge>
                    <Badge variant="outline">{exercise.type === "exercise" ? t.exercise : t.quiz}</Badge>
                  </div>
                  <p className="text-gray-600 mb-2">{exercise.description}</p>
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span>{t.grade}: {exercise.grade}</span>
                    <span>{t.questions}: {exercise.questions.length}</span>
                    <span>{new Date(exercise.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      // Activer la caméra lors du lancement d'un exercice/quiz
                      activateCamera()
                    }}
                  >
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onUpdateCustomExercise(exercise.id, { isActive: !exercise.isActive })}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onDeleteCustomExercise(exercise.id)}
                    className="text-red-600 hover:text-red-700"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {customExercises.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-blue-700 mb-2">Aucun exercice créé</h3>
            <p className="text-gray-500 mb-4">Commencez par créer votre premier exercice ou quiz.</p>
            <Button onClick={() => setCurrentView("create")} className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              {t.createExercise}
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )

  const renderResults = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">{t.results}</h2>
        <Button onClick={() => downloadPDF("Résultats des élèves", "resultats.txt")} variant="outline">
          <Download className="h-4 w-4 mr-2" />
          {t.downloadResults}
        </Button>
      </div>

      {gameResults.length > 0 ? (
        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {t.studentName}
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {t.gameType}
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {t.score}
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {t.date}
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {t.grade}
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {gameResults.map((result, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-indigo-700">{result.studentName}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-purple-600">{result.gameType}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="text-sm text-green-700">
                            {result.score}/{result.maxScore}
                          </div>
                          <div className="ml-2">
                            <Progress
                              value={(result.score / result.maxScore) * 100}
                              className="w-16 h-2"
                            />
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {new Date(result.date).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm text-blue-600">{result.grade}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardContent className="p-12 text-center">
            <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-indigo-700 mb-2">{t.noResults}</h3>
            <p className="text-gray-500">Les résultats des exercices apparaîtront ici une fois que les élèves auront commencé à jouer.</p>
          </CardContent>
        </Card>
      )}
    </div>
  )

  const renderCourses = () => {
    const currentCourse = getCurrentCourse()
    const currentUnit = getCurrentUnit()
    const currentLesson = getCurrentLesson()

    if (currentLesson) {
      return (
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSelectedLesson(null)}
              className="text-blue-600 hover:text-blue-700"
            >
              ← {t.backToCourses}
            </Button>
          </div>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-2xl">{currentLesson.title}</CardTitle>
                  <p className="text-gray-600 mt-1">
                    {t[`grade_${selectedGrade}` as keyof typeof t]} - {currentUnit?.title}
                  </p>
                </div>
                {currentLesson.pdfPath && (
                  <Button
                    onClick={() => downloadCoursePDF(currentLesson)}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    {t.downloadCoursePDF}
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {currentLesson.theory && (
                <div>
                  <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                    <Brain className="h-5 w-5 text-blue-500" />
                    {t.theory}
                  </h3>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <p className="text-gray-700 leading-relaxed">{currentLesson.theory}</p>
                  </div>
                </div>
              )}

              {currentLesson.tip && (
                <div>
                  <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                    <Lightbulb className="h-5 w-5 text-yellow-500" />
                    {t.tip}
                  </h3>
                  <div className="bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-400">
                    <p className="text-gray-700 leading-relaxed">{currentLesson.tip}</p>
                  </div>
                </div>
              )}

              {currentLesson.examples && currentLesson.examples.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                    <Star className="h-5 w-5 text-green-500" />
                    {t.examples}
                  </h3>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <ul className="space-y-2">
                      {currentLesson.examples.map((example, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <span className="text-green-600 font-bold mt-1">•</span>
                          <span className="text-gray-700">{example}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {currentLesson.exercises && currentLesson.exercises.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                    <PenTool className="h-5 w-5 text-purple-500" />
                    {t.exercisesSection}
                  </h3>
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <ul className="space-y-3">
                      {currentLesson.exercises.map((exercise, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <span className="bg-purple-100 text-purple-700 text-sm font-medium px-2 py-1 rounded-full min-w-[24px] text-center">
                            {index + 1}
                          </span>
                          <span className="text-gray-700">{exercise}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )
    }

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">{t.courses}</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Grade Selection */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">{t.selectGrade}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {[1, 2, 3, 4, 5, 6].map((grade) => (
                  <Button
                    key={grade}
                    variant={selectedGrade === grade.toString() ? "default" : "outline"}
                    className="w-full justify-start"
                    onClick={() => {
                      setSelectedGrade(grade.toString())
                      setSelectedUnit("1")
                      setSelectedLesson(null)
                    }}
                  >
                    {t[`grade_${grade}` as keyof typeof t]}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Unit Selection */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">{t.selectUnit}</CardTitle>
            </CardHeader>
            <CardContent>
              {currentCourse ? (
                <div className="space-y-2">
                  {currentCourse.units.map((unit) => (
                    <Button
                      key={unit.id}
                      variant={selectedUnit === unit.id ? "default" : "outline"}
                      className="w-full justify-start text-left h-auto p-3"
                      onClick={() => {
                        setSelectedUnit(unit.id)
                        setSelectedLesson(null)
                      }}
                    >
                      <div>
                        <div className="font-medium">{t.unit} {unit.id}</div>
                        <div className="text-sm opacity-80">{unit.title}</div>
                      </div>
                    </Button>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-center py-4">Sélectionnez d'abord un niveau</p>
              )}
            </CardContent>
          </Card>

          {/* Lesson Selection */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">{t.selectLesson}</CardTitle>
            </CardHeader>
            <CardContent>
              {currentUnit ? (
                <div className="space-y-2">
                  {currentUnit.lessons.map((lesson) => (
                    <Button
                      key={lesson.id}
                      variant="outline"
                      className="w-full justify-start text-left h-auto p-3"
                      onClick={() => setSelectedLesson(lesson.id)}
                    >
                      <div>
                        <div className="font-medium">{lesson.title}</div>
                        {lesson.pdfPath && (
                          <div className="text-xs text-green-600 mt-1">PDF disponible</div>
                        )}
                      </div>
                    </Button>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-center py-4">Sélectionnez d'abord une unité</p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Program Content Overview */}
        {currentCourse && (
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <BookMarked className="h-5 w-5" />
                  {t.programContent} - {t[`grade_${selectedGrade}` as keyof typeof t]}
                </CardTitle>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => downloadGlobalCorrections(selectedGrade)}
                    className="bg-green-50 hover:bg-green-100 text-green-700"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Corrections {t[`grade_${selectedGrade}` as keyof typeof t]}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => downloadAllCorrections()}
                    className="bg-blue-50 hover:bg-blue-100 text-blue-700"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Toutes les corrections
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {currentCourse.units.map((unit) => (
                  <div key={unit.id} className="border rounded-lg p-4">
                    <h3 className="font-semibold text-lg mb-2">
                      {t.unit} {unit.id}: {unit.title}
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {unit.lessons.map((lesson) => (
                        <div
                          key={lesson.id}
                          className="flex items-center justify-between p-2 bg-gray-50 rounded cursor-pointer hover:bg-gray-100"
                          onClick={() => {
                            setSelectedUnit(unit.id)
                            setSelectedLesson(lesson.id)
                          }}
                        >
                          <span className="text-sm">{lesson.title}</span>
                          <div className="flex items-center gap-1">
                            {lesson.pdfPath && (
                              <Badge variant="outline" className="text-xs">
                                PDF
                              </Badge>
                            )}
                            <Button size="sm" variant="ghost">
                              <Eye className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    )
  }

  const renderCorrections = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">{t.corrections}</h2>
      </div>

      <Tabs value={correctionMode} onValueChange={(value) => setCorrectionMode(value as "view" | "correct")}>
        <TabsList>
          <TabsTrigger value="view">{t.pendingCorrections}</TabsTrigger>
          <TabsTrigger value="correct">{t.correctedWorks}</TabsTrigger>
        </TabsList>

        <TabsContent value="view" className="space-y-4">
          {studentWorks.filter((work) => !work.correctedAt).length > 0 ? (
            <div className="grid gap-4">
              {studentWorks
                .filter((work) => !work.correctedAt)
                .map((work) => (
                  <Card key={work.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold mb-2">{work.exerciseTitle}</h3>
                          <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                            <span>{t.studentName}: {work.studentName}</span>
                            <span>{t.score}: {work.score}/{work.maxScore}</span>
                            <span>{new Date(work.submittedAt).toLocaleDateString()}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Progress value={(work.score / work.maxScore) * 100} className="flex-1 h-2" />
                            <span className="text-sm font-medium">
                              {Math.round((work.score / work.maxScore) * 100)}%
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setSelectedWork(work)}
                          >
                            <ClipboardCheck className="h-4 w-4 mr-1" />
                            {t.correctWork}
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => downloadCorrectionPDF(work)}
                          >
                            <Download className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </div>
          ) : (
            <Card>
              <CardContent className="p-12 text-center">
                <ClipboardCheck className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-orange-700 mb-2">Aucune correction en attente</h3>
                <p className="text-gray-500">Tous les travaux ont été corrigés ou aucun travail n'a été soumis.</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="correct" className="space-y-4">
          {studentWorks.filter((work) => work.correctedAt).length > 0 ? (
            <div className="grid gap-4">
              {studentWorks
                .filter((work) => work.correctedAt)
                .map((work) => (
                  <Card key={work.id}>
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold mb-2">{work.exerciseTitle}</h3>
                          <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                            <span>{t.studentName}: {work.studentName}</span>
                            <span>{t.gradeOutOf20}: {work.grade}/20</span>
                            <span>Corrigé le: {new Date(work.correctedAt!).toLocaleDateString()}</span>
                          </div>
                          {work.teacherFeedback && (
                            <div className="bg-blue-50 p-3 rounded-lg">
                              <p className="text-sm text-gray-700">{work.teacherFeedback}</p>
                            </div>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant={work.grade >= 10 ? "default" : "destructive"}>
                            {work.grade}/20
                          </Badge>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => downloadCorrectionPDF(work)}
                          >
                            <Download className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </div>
          ) : (
            <Card>
              <CardContent className="p-12 text-center">
                <CheckCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-green-700 mb-2">Aucun travail corrigé</h3>
                <p className="text-gray-500">Les travaux corrigés apparaîtront ici.</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>

      {/* Correction Modal */}
      {selectedWork && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <CardHeader>
              <CardTitle>{t.correctWork}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold">{t.studentWork}</h3>
                <p className="text-sm text-gray-600">
                  {selectedWork.studentName} - {selectedWork.exerciseTitle}
                </p>
                <p className="text-sm text-gray-600">
                  Score: {selectedWork.score}/{selectedWork.maxScore}
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="grade">{t.gradeOutOf20}</Label>
                  <Input
                    id="grade"
                    type="number"
                    min="0"
                    max="20"
                    defaultValue={selectedWork.grade}
                  />
                </div>

                <div>
                  <Label htmlFor="feedback">{t.teacherFeedback}</Label>
                  <Textarea
                    id="feedback"
                    placeholder={t.addFeedback}
                    defaultValue={selectedWork.teacherFeedback || ""}
                    rows={4}
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setSelectedWork(null)}>
                  {t.cancel}
                </Button>
                <Button
                  onClick={() => {
                    const gradeInput = document.getElementById("grade") as HTMLInputElement
                    const feedbackInput = document.getElementById("feedback") as HTMLTextAreaElement
                    handleCorrectWork(
                      selectedWork,
                      parseInt(gradeInput.value) || 0,
                      feedbackInput.value
                    )
                  }}
                >
                  {t.submitCorrection}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )

  const renderCreate = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">{t.createExercise}</h2>
        <Button variant="outline" onClick={() => setCurrentView("exercises")}>
          {t.cancel}
        </Button>
      </div>

      <Card>
        <CardContent className="p-6 space-y-6">
          {/* Exercise Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="title">{t.exerciseTitle}</Label>
              <Input
                id="title"
                value={newExercise.title}
                onChange={(e) => setNewExercise((prev) => ({ ...prev, title: e.target.value }))}
                placeholder="Entrez le titre de l'exercice"
              />
            </div>

            <div>
              <Label htmlFor="grade">{t.exerciseGrade}</Label>
              <Select
                value={newExercise.grade}
                onValueChange={(value) => setNewExercise((prev) => ({ ...prev, grade: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionner le niveau" />
                </SelectTrigger>
                <SelectContent>
                  {[1, 2, 3, 4, 5, 6].map((grade) => (
                    <SelectItem key={grade} value={grade.toString()}>
                      {t[`grade_${grade}` as keyof typeof t]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <Label htmlFor="description">{t.exerciseDescription}</Label>
            <Textarea
              id="description"
              value={newExercise.description}
              onChange={(e) => setNewExercise((prev) => ({ ...prev, description: e.target.value }))}
              placeholder="Décrivez l'exercice"
              rows={3}
            />
          </div>

          <div>
            <Label htmlFor="type">{t.exerciseType}</Label>
            <Select
              value={newExercise.type}
              onValueChange={(value: "exercise" | "quiz") => setNewExercise((prev) => ({ ...prev, type: value }))}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="exercise">{t.exercise}</SelectItem>
                <SelectItem value="quiz">{t.quiz}</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Questions Section */}
          <div className="border-t pt-6">
            <h3 className="text-lg font-semibold mb-4">{t.questions}</h3>

            {/* Add Question Form */}
            <Card className="mb-4">
              <CardContent className="p-4 space-y-4">
                <div>
                  <Label htmlFor="question">{t.questionText}</Label>
                  <Input
                    id="question"
                    value={currentQuestion.question}
                    onChange={(e) => setCurrentQuestion((prev) => ({ ...prev, question: e.target.value }))}
                    placeholder="Entrez la question"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {currentQuestion.options.map((option, index) => (
                    <div key={index}>
                      <Label htmlFor={`option-${index}`}>
                        {t.option} {index + 1}
                        {index === currentQuestion.correctAnswer && (
                          <span className="text-green-600 ml-1">✓</span>
                        )}
                      </Label>
                      <Input
                        id={`option-${index}`}
                        value={option}
                        onChange={(e) => {
                          const newOptions = [...currentQuestion.options]
                          newOptions[index] = e.target.value
                          setCurrentQuestion((prev) => ({ ...prev, options: newOptions }))
                        }}
                        placeholder={`Option ${index + 1}`}
                      />
                    </div>
                  ))}
                </div>

                <div>
                  <Label htmlFor="correct-answer">{t.correctAnswer}</Label>
                  <Select
                    value={currentQuestion.correctAnswer.toString()}
                    onValueChange={(value) => setCurrentQuestion((prev) => ({ ...prev, correctAnswer: parseInt(value) }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {currentQuestion.options.map((option, index) => (
                        <SelectItem key={index} value={index.toString()}>
                          {t.option} {index + 1}: {option || `Option ${index + 1}`}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="explanation">{t.explanation}</Label>
                  <Textarea
                    id="explanation"
                    value={currentQuestion.explanation}
                    onChange={(e) => setCurrentQuestion((prev) => ({ ...prev, explanation: e.target.value }))}
                    placeholder="Explication de la réponse (optionnel)"
                    rows={2}
                  />
                </div>

                <Button onClick={addQuestion} className="w-full">
                  <Plus className="h-4 w-4 mr-2" />
                  {t.addQuestion}
                </Button>
              </CardContent>
            </Card>

            {/* Questions List */}
            {newExercise.questions.length > 0 && (
              <div className="space-y-2">
                <h4 className="font-medium">Questions ajoutées ({newExercise.questions.length})</h4>
                {newExercise.questions.map((question, index) => (
                  <Card key={question.id}>
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <p className="font-medium mb-2">
                            {index + 1}. {question.question}
                          </p>
                          <div className="grid grid-cols-2 gap-2 text-sm">
                            {question.options.map((option, optIndex) => (
                              <div
                                key={optIndex}
                                className={`p-2 rounded ${
                                  optIndex === question.correctAnswer
                                    ? "bg-green-100 text-green-800"
                                    : "bg-gray-100"
                                }`}
                              >
                                {optIndex === question.correctAnswer && "✓ "}
                                {option}
                              </div>
                            ))}
                          </div>
                          {question.explanation && (
                            <p className="text-sm text-gray-600 mt-2 italic">
                              Explication: {question.explanation}
                            </p>
                          )}
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => removeQuestion(question.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>

          {/* Submit Button */}
          <div className="flex justify-end gap-2 pt-6 border-t">
            <Button variant="outline" onClick={() => setCurrentView("exercises")}>
              {t.cancel}
            </Button>
            <Button
              onClick={handleCreateExercise}
              disabled={!newExercise.title || !newExercise.description || !newExercise.grade || newExercise.questions.length === 0}
              className="bg-blue-600 hover:bg-blue-700"
            >
              {t.publish}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <div className="text-2xl font-bold text-blue-600">📚 MathPlatform</div>
              <div className="text-sm text-gray-500">
                {teacher.firstName} {teacher.lastName}
              </div>
            </div>

            <nav className="flex items-center gap-1">
              <Button
                variant={currentView === "home" ? "default" : "ghost"}
                size="sm"
                onClick={() => setCurrentView("home")}
              >
                <Target className="h-4 w-4 mr-2" />
                {t.dashboard}
              </Button>

              <Button
                variant={currentView === "courses" ? "default" : "ghost"}
                size="sm"
                onClick={() => setCurrentView("courses")}
              >
                <BookOpen className="h-4 w-4 mr-2" />
                {t.courses}
              </Button>

              <Button
                variant={currentView === "exercises" ? "default" : "ghost"}
                size="sm"
                onClick={() => setCurrentView("exercises")}
              >
                <FileText className="h-4 w-4 mr-2" />
                {t.exercises}
              </Button>

              <Button
                variant={currentView === "corrections" ? "default" : "ghost"}
                size="sm"
                onClick={() => setCurrentView("corrections")}
              >
                <ClipboardCheck className="h-4 w-4 mr-2" />
                {t.corrections}
              </Button>

              <Button
                variant={currentView === "results" ? "default" : "ghost"}
                size="sm"
                onClick={() => setCurrentView("results")}
              >
                <BarChart3 className="h-4 w-4 mr-2" />
                {t.results}
              </Button>

              <Button variant="ghost" size="sm" onClick={onLogout} className="text-red-600 hover:text-red-700">
                {t.logout}
              </Button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentView === "home" && renderHome()}
        {currentView === "exercises" && renderExercises()}
        {currentView === "results" && renderResults()}
        {currentView === "courses" && renderCourses()}
        {currentView === "corrections" && renderCorrections()}
        {currentView === "create" && renderCreate()}
      </main>
    </div>
  )
}

