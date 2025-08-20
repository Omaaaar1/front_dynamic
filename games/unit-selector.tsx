"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { BookOpen, ArrowRight, Brain } from "lucide-react"
import UnitExercises from "./unit-exercises"
import UnitQuiz from "./unit-quiz"

interface Student {
  id: string
  firstName: string
  lastName: string
  grade: string
  language: "fr" | "ar"
}

interface UnitSelectorProps {
  student: Student
  onAddResult: (result: { gameType: string; score: number; maxScore: number }) => void
}

export default function UnitSelector({ student, onAddResult }: UnitSelectorProps) {
  const [selectedUnit, setSelectedUnit] = useState<string | null>(null)
  const [selectedType, setSelectedType] = useState<"exercises" | "quiz" | null>(null)

  const translations = {
    fr: {
      selectUnit: "Choisir une unité",
      backToUnits: "Retour aux unités",
      exercises: "Exercices",
      quiz: "Quiz",
      units: "Unités du Programme",
    },
    ar: {
      selectUnit: "اختر وحدة",
      backToUnits: "العودة للوحدات",
      exercises: "تمارين",
      quiz: "اختبار",
      units: "وحدات المنهج",
    },
  }

  const t = translations[student.language]

  // Programme par niveau et unité
  const curriculum = {
    "1": {
      fr: [
        {
          id: "unit1",
          title: "Unité 1 : Les nombres et le dénombrement",
          description: "Apprendre à compter de 0 à 20 avec des animaux",
          icon: "🔢",
          color: "bg-blue-500",
        },
        {
          id: "unit2",
          title: "Unité 2 : Introduction aux opérations",
          description: "Première approche de l'addition et soustraction",
          icon: "➕",
          color: "bg-green-500",
        },
        {
          id: "unit3",
          title: "Unité 3 : Les formes simples",
          description: "Reconnaître cercle, carré, triangle",
          icon: "⭕",
          color: "bg-purple-500",
        },
        {
          id: "unit4",
          title: "Unité 4 : Mesures simples",
          description: "Grand/petit, long/court avec des animaux",
          icon: "📏",
          color: "bg-pink-500",
        },
      ],
      ar: [
        {
          id: "unit1",
          title: "الوحدة 1: الأرقام والعد",
          description: "تعلم العد من 0 إلى 20 مع الحيوانات",
          icon: "🔢",
          color: "bg-blue-500",
        },
        {
          id: "unit2",
          title: "الوحدة 2: مقدمة في العمليات",
          description: "المقاربة الأولى للجمع والطرح",
          icon: "➕",
          color: "bg-green-500",
        },
        {
          id: "unit3",
          title: "الوحدة 3: الأشكال البسيطة",
          description: "التعرف على الدائرة والمربع والمثلث",
          icon: "⭕",
          color: "bg-purple-500",
        },
        {
          id: "unit4",
          title: "الوحدة 4: القياسات البسيطة",
          description: "كبير/صغير، طويل/قصير مع الحيوانات",
          icon: "📏",
          color: "bg-pink-500",
        },
      ],
    },
    "2": {
      fr: [
        {
          id: "unit1",
          title: "Unité 1 : Les nombres jusqu'à 100",
          description: "Compter, ordonner et comparer jusqu'à 100",
          icon: "💯",
          color: "bg-blue-500",
        },
        {
          id: "unit2",
          title: "Unité 2 : Addition et soustraction",
          description: "Opérations avec et sans retenue",
          icon: "➕",
          color: "bg-green-500",
        },
        {
          id: "unit3",
          title: "Unité 3 : Géométrie de base",
          description: "Formes, lignes droites et courbes",
          icon: "📐",
          color: "bg-purple-500",
        },
        {
          id: "unit4",
          title: "Unité 4 : Mesures et temps",
          description: "Longueurs, heures simples",
          icon: "⏰",
          color: "bg-orange-500",
        },
        {
          id: "unit5",
          title: "Unité 5 : Problèmes simples",
          description: "Résoudre des problèmes du quotidien",
          icon: "🧩",
          color: "bg-red-500",
        },
      ],
      ar: [
        {
          id: "unit1",
          title: "الوحدة 1: الأرقام حتى 100",
          description: "العد والترتيب والمقارنة حتى 100",
          icon: "💯",
          color: "bg-blue-500",
        },
        {
          id: "unit2",
          title: "الوحدة 2: الجمع والطرح",
          description: "العمليات مع وبدون الاستلاف",
          icon: "➕",
          color: "bg-green-500",
        },
        {
          id: "unit3",
          title: "الوحدة 3: الهندسة الأساسية",
          description: "الأشكال والخطوط المستقيمة والمنحنية",
          icon: "📐",
          color: "bg-purple-500",
        },
        {
          id: "unit4",
          title: "الوحدة 4: القياسات والوقت",
          description: "الأطوال والساعات البسيطة",
          icon: "⏰",
          color: "bg-orange-500",
        },
        {
          id: "unit5",
          title: "الوحدة 5: المسائل البسيطة",
          description: "حل مسائل من الحياة اليومية",
          icon: "🧩",
          color: "bg-red-500",
        },
      ],
    },
    "3": {
      fr: [
        {
          id: "unit1",
          title: "Unité 1 : Les nombres jusqu'à 1000",
          description: "Numération, décomposition, comparaison",
          icon: "🔢",
          color: "bg-blue-500",
        },
        {
          id: "unit2",
          title: "Unité 2 : Les quatre opérations",
          description: "Addition, soustraction, multiplication, division",
          icon: "✖️",
          color: "bg-green-500",
        },
        {
          id: "unit3",
          title: "Unité 3 : Géométrie plane",
          description: "Polygones, angles, symétrie",
          icon: "📐",
          color: "bg-purple-500",
        },
        {
          id: "unit4",
          title: "Unité 4 : Fractions simples",
          description: "1/2, 1/3, 1/4 avec représentations",
          icon: "🍕",
          color: "bg-orange-500",
        },
        {
          id: "unit5",
          title: "Unité 5 : Mesures et grandeurs",
          description: "Longueur, masse, capacité, temps",
          icon: "⚖️",
          color: "bg-pink-500",
        },
        {
          id: "unit6",
          title: "Unité 6 : Résolution de problèmes",
          description: "Problèmes à une ou deux étapes",
          icon: "🧩",
          color: "bg-red-500",
        },
      ],
      ar: [
        {
          id: "unit1",
          title: "الوحدة 1: الأرقام حتى 1000",
          description: "الترقيم والتفكيك والمقارنة",
          icon: "🔢",
          color: "bg-blue-500",
        },
        {
          id: "unit2",
          title: "الوحدة 2: العمليات الأربع",
          description: "الجمع والطرح والضرب والقسمة",
          icon: "✖️",
          color: "bg-green-500",
        },
        {
          id: "unit3",
          title: "الوحدة 3: الهندسة المستوية",
          description: "المضلعات والزوايا والتماثل",
          icon: "📐",
          color: "bg-purple-500",
        },
        {
          id: "unit4",
          title: "الوحدة 4: الكسور البسيطة",
          description: "1/2, 1/3, 1/4 مع التمثيلات",
          icon: "🍕",
          color: "bg-orange-500",
        },
        {
          id: "unit5",
          title: "الوحدة 5: القياسات والمقادير",
          description: "الطول والكتلة والسعة والوقت",
          icon: "⚖️",
          color: "bg-pink-500",
        },
        {
          id: "unit6",
          title: "الوحدة 6: حل المسائل",
          description: "مسائل بخطوة أو خطوتين",
          icon: "🧩",
          color: "bg-red-500",
        },
      ],
    },
    "4": {
      fr: [
        {
          id: "unit1",
          title: "Unité 1 : Grands nombres",
          description: "Nombres jusqu'à 10 000, décomposition",
          icon: "🔢",
          color: "bg-blue-500",
        },
        {
          id: "unit2",
          title: "Unité 2 : Opérations avancées",
          description: "Multiplication à 2 chiffres, division euclidienne",
          icon: "✖️",
          color: "bg-green-500",
        },
        {
          id: "unit3",
          title: "Unité 3 : Fractions et décimaux",
          description: "Fractions équivalentes, nombres décimaux",
          icon: "🍰",
          color: "bg-orange-500",
        },
        {
          id: "unit4",
          title: "Unité 4 : Géométrie et mesures",
          description: "Périmètre, aire, angles",
          icon: "📐",
          color: "bg-purple-500",
        },
        {
          id: "unit5",
          title: "Unité 5 : Proportionnalité",
          description: "Tableaux de proportionnalité, échelles",
          icon: "📊",
          color: "bg-pink-500",
        },
        {
          id: "unit6",
          title: "Unité 6 : Problèmes complexes",
          description: "Problèmes à plusieurs étapes",
          icon: "🧩",
          color: "bg-red-500",
        },
      ],
      ar: [
        {
          id: "unit1",
          title: "الوحدة 1: الأرقام الكبيرة",
          description: "الأرقام حتى 10000، التفكيك",
          icon: "🔢",
          color: "bg-blue-500",
        },
        {
          id: "unit2",
          title: "الوحدة 2: العمليات المتقدمة",
          description: "الضرب برقمين، القسمة الإقليدية",
          icon: "✖️",
          color: "bg-green-500",
        },
        {
          id: "unit3",
          title: "الوحدة 3: الكسور والعشريات",
          description: "الكسور المتكافئة، الأرقام العشرية",
          icon: "🍰",
          color: "bg-orange-500",
        },
        {
          id: "unit4",
          title: "الوحدة 4: الهندسة والقياسات",
          description: "المحيط والمساحة والزوايا",
          icon: "📐",
          color: "bg-purple-500",
        },
        {
          id: "unit5",
          title: "الوحدة 5: التناسب",
          description: "جداول التناسب والمقاييس",
          icon: "📊",
          color: "bg-pink-500",
        },
        {
          id: "unit6",
          title: "الوحدة 6: المسائل المعقدة",
          description: "مسائل بعدة خطوات",
          icon: "🧩",
          color: "bg-red-500",
        },
      ],
    },
    "5": {
      fr: [
        {
          id: "unit1",
          title: "Unité 1 : Nombres et calculs",
          description: "Nombres entiers, décimaux, opérations",
          icon: "🔢",
          color: "bg-blue-500",
        },
        {
          id: "unit2",
          title: "Unité 2 : Fractions",
          description: "Opérations sur les fractions",
          icon: "🍕",
          color: "bg-orange-500",
        },
        {
          id: "unit3",
          title: "Unité 3 : Géométrie",
          description: "Solides, volumes, constructions",
          icon: "🔺",
          color: "bg-purple-500",
        },
        {
          id: "unit4",
          title: "Unité 4 : Mesures",
          description: "Conversions, aires, volumes",
          icon: "📏",
          color: "bg-pink-500",
        },
        {
          id: "unit5",
          title: "Unité 5 : Proportionnalité",
          description: "Pourcentages, échelles, vitesse",
          icon: "📊",
          color: "bg-green-500",
        },
        {
          id: "unit6",
          title: "Unité 6 : Données et graphiques",
          description: "Tableaux, graphiques, statistiques",
          icon: "📈",
          color: "bg-red-500",
        },
      ],
      ar: [
        {
          id: "unit1",
          title: "الوحدة 1: الأرقام والحسابات",
          description: "الأرقام الصحيحة والعشرية والعمليات",
          icon: "🔢",
          color: "bg-blue-500",
        },
        {
          id: "unit2",
          title: "الوحدة 2: الكسور",
          description: "العمليات على الكسور",
          icon: "🍕",
          color: "bg-orange-500",
        },
        {
          id: "unit3",
          title: "الوحدة 3: الهندسة",
          description: "المجسمات والأحجام والإنشاءات",
          icon: "🔺",
          color: "bg-purple-500",
        },
        {
          id: "unit4",
          title: "الوحدة 4: القياسات",
          description: "التحويلات والمساحات والأحجام",
          icon: "📏",
          color: "bg-pink-500",
        },
        {
          id: "unit5",
          title: "الوحدة 5: التناسب",
          description: "النسب المئوية والمقاييس والسرعة",
          icon: "📊",
          color: "bg-green-500",
        },
        {
          id: "unit6",
          title: "الوحدة 6: البيانات والرسوم البيانية",
          description: "الجداول والرسوم البيانية والإحصاء",
          icon: "📈",
          color: "bg-red-500",
        },
      ],
    },
    "6": {
      fr: [
        {
          id: "unit1",
          title: "Unité 1 : Nombres et opérations",
          description: "Nombres relatifs, puissances, racines",
          icon: "🔢",
          color: "bg-blue-500",
        },
        {
          id: "unit2",
          title: "Unité 2 : Algèbre initiation",
          description: "Expressions littérales, équations simples",
          icon: "📝",
          color: "bg-green-500",
        },
        {
          id: "unit3",
          title: "Unité 3 : Géométrie avancée",
          description: "Cercle, angles, constructions complexes",
          icon: "⭕",
          color: "bg-purple-500",
        },
        {
          id: "unit4",
          title: "Unité 4 : Proportionnalité avancée",
          description: "Fonctions linéaires, graphiques",
          icon: "📊",
          color: "bg-orange-500",
        },
        {
          id: "unit5",
          title: "Unité 5 : Aires et volumes",
          description: "Calculs d'aires et volumes complexes",
          icon: "📐",
          color: "bg-pink-500",
        },
        {
          id: "unit6",
          title: "Unité 6 : Statistiques et probabilités",
          description: "Moyennes, médianes, probabilités",
          icon: "📈",
          color: "bg-red-500",
        },
      ],
      ar: [
        {
          id: "unit1",
          title: "الوحدة 1: الأرقام والعمليات",
          description: "الأرقام النسبية والقوى والجذور",
          icon: "🔢",
          color: "bg-blue-500",
        },
        {
          id: "unit2",
          title: "الوحدة 2: مقدمة في الجبر",
          description: "التعبيرات الحرفية والمعادلات البسيطة",
          icon: "📝",
          color: "bg-green-500",
        },
        {
          id: "unit3",
          title: "الوحدة 3: الهندسة المتقدمة",
          description: "الدائرة والزوايا والإنشاءات المعقدة",
          icon: "⭕",
          color: "bg-purple-500",
        },
        {
          id: "unit4",
          title: "الوحدة 4: التناسب المتقدم",
          description: "الدوال الخطية والرسوم البيانية",
          icon: "📊",
          color: "bg-orange-500",
        },
        {
          id: "unit5",
          title: "الوحدة 5: المساحات والأحجام",
          description: "حسابات المساحات والأحجام المعقدة",
          icon: "📐",
          color: "bg-pink-500",
        },
        {
          id: "unit6",
          title: "الوحدة 6: الإحصاء والاحتماليات",
          description: "المتوسطات والوسيط والاحتماليات",
          icon: "📈",
          color: "bg-red-500",
        },
      ],
    },
  }

  const currentUnits = curriculum[student.grade as keyof typeof curriculum]?.[student.language] || []

  const renderContent = () => {
    if (selectedUnit && selectedType) {
      if (selectedType === "exercises") {
        return <UnitExercises student={student} unitId={selectedUnit} onComplete={onAddResult} />
      } else {
        return <UnitQuiz student={student} unitId={selectedUnit} onComplete={onAddResult} />
      }
    }

    if (selectedUnit) {
      const unit = currentUnits.find((u) => u.id === selectedUnit)
      return (
        <div className="space-y-6">
          <Card className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold mb-2">{unit?.title}</h2>
                  <p className="text-indigo-100">{unit?.description}</p>
                </div>
                <div className="text-6xl">{unit?.icon}</div>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card
              className="hover:shadow-lg transition-all cursor-pointer transform hover:scale-105"
              onClick={() => setSelectedType("exercises")}
            >
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-purple-900 mb-2">{t.exercises}</h3>
                <p className="text-purple-600 mb-4">10 exercices pratiques</p>
                <Badge className="bg-blue-100 text-blue-800">Disponible</Badge>
              </CardContent>
            </Card>

            <Card
              className="hover:shadow-lg transition-all cursor-pointer transform hover:scale-105"
              onClick={() => setSelectedType("quiz")}
            >
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Brain className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-purple-900 mb-2">{t.quiz}</h3>
                <p className="text-purple-600 mb-4">10 questions rapides</p>
                <Badge className="bg-green-100 text-green-800">Disponible</Badge>
              </CardContent>
            </Card>
          </div>
        </div>
      )
    }

    return (
      <div className="space-y-6">
        <Card className="bg-gradient-to-r from-purple-600 to-pink-600 text-white border-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold mb-2 flex items-center">
                  <BookOpen className="w-8 h-8 mr-3" />
                  {t.units} - Niveau {student.grade}
                </h2>
                <p className="text-purple-100">{student.language === "fr" ? "Français" : "العربية"}</p>
              </div>
              <div className="text-6xl animate-bounce">📚</div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentUnits.map((unit) => (
            <Card
              key={unit.id}
              className="hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:scale-105"
              onClick={() => setSelectedUnit(unit.id)}
            >
              <CardHeader className="pb-4">
                <div className={`w-16 h-16 ${unit.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <span className="text-3xl">{unit.icon}</span>
                </div>
                <CardTitle className="text-center text-purple-900 text-sm leading-tight">{unit.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-purple-600 text-sm mb-4">{unit.description}</p>
                <div className="flex justify-center space-x-2">
                  <Badge className="bg-blue-100 text-blue-800 text-xs">10 Exercices</Badge>
                  <Badge className="bg-green-100 text-green-800 text-xs">10 Quiz</Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Animal encouragement pour les petits niveaux */}
        {Number.parseInt(student.grade) <= 2 && (
          <Card className="bg-yellow-50 border-yellow-200">
            <CardContent className="p-6 text-center">
              <div className="flex justify-center space-x-4 mb-4">
                <span className="text-4xl animate-bounce">🦊</span>
                <span className="text-4xl animate-pulse">🐻</span>
                <span className="text-4xl animate-bounce">🦁</span>
                <span className="text-4xl animate-pulse">🐰</span>
              </div>
              <p className="text-yellow-800 font-medium">
                {student.language === "fr"
                  ? "Choisis une unité et amuse-toi en apprenant avec tes amis les animaux !"
                  : "اختر وحدة واستمتع بالتعلم مع أصدقائك الحيوانات!"}
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {(selectedUnit || selectedType) && (
        <div className="flex items-center justify-between">
          <Button
            variant="outline"
            onClick={() => {
              if (selectedType) {
                setSelectedType(null)
              } else {
                setSelectedUnit(null)
              }
            }}
            className="border-purple-200 text-purple-700 hover:bg-purple-50"
          >
            <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
            {selectedType ? "Retour à l'unité" : t.backToUnits}
          </Button>
        </div>
      )}
      {renderContent()}
    </div>
  )
}
