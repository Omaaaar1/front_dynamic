"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Star, Trophy, Shapes, RefreshCw } from "lucide-react"

interface Student {
  id: string
  firstName: string
  lastName: string
  grade: string
  language: "fr" | "ar"
}

interface GeometryGameProps {
  student: Student
  onComplete: (result: { gameType: string; score: number; maxScore: number }) => void
}

export default function GeometryGame({ student, onComplete }: GeometryGameProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [gameComplete, setGameComplete] = useState(false)
  const [questions, setQuestions] = useState<any[]>([])

  const translations = {
    fr: {
      title: "Formes et Géométrie",
      question: "Question",
      of: "sur",
      score: "Score",
      identifyShape: "Identifie cette forme",
      chooseShape: "Choisis la bonne forme",
      correct: "Correct !",
      incorrect: "Incorrect !",
      next: "Suivant",
      finish: "Terminer",
      gameComplete: "Jeu terminé !",
      finalScore: "Score final",
      playAgain: "Rejouer",
      wellDone: "Bien joué !",
      shapes: {
        circle: "Cercle",
        square: "Carré",
        triangle: "Triangle",
        rectangle: "Rectangle",
        pentagon: "Pentagone",
        hexagon: "Hexagone",
      },
    },
    ar: {
      title: "الأشكال والهندسة",
      question: "السؤال",
      of: "من",
      score: "النتيجة",
      identifyShape: "حدد هذا الشكل",
      chooseShape: "اختر الشكل الصحيح",
      correct: "صحيح!",
      incorrect: "خطأ!",
      next: "التالي",
      finish: "إنهاء",
      gameComplete: "انتهت اللعبة!",
      finalScore: "النتيجة النهائية",
      playAgain: "العب مرة أخرى",
      wellDone: "أحسنت!",
      shapes: {
        circle: "دائرة",
        square: "مربع",
        triangle: "مثلث",
        rectangle: "مستطيل",
        pentagon: "خماسي",
        hexagon: "سداسي",
      },
    },
  }

  const t = translations[student.language]

  const shapes = [
    { name: "circle", svg: <circle cx="50" cy="50" r="40" fill="#3B82F6" />, color: "bg-blue-500" },
    { name: "square", svg: <rect x="10" y="10" width="80" height="80" fill="#10B981" />, color: "bg-green-500" },
    { name: "triangle", svg: <polygon points="50,10 90,90 10,90" fill="#F59E0B" />, color: "bg-yellow-500" },
    { name: "rectangle", svg: <rect x="10" y="25" width="80" height="50" fill="#EF4444" />, color: "bg-red-500" },
    {
      name: "pentagon",
      svg: <polygon points="50,10 90,35 75,85 25,85 10,35" fill="#8B5CF6" />,
      color: "bg-purple-500",
    },
    {
      name: "hexagon",
      svg: <polygon points="50,10 85,30 85,70 50,90 15,70 15,30" fill="#EC4899" />,
      color: "bg-pink-500",
    },
  ]

  const generateQuestions = () => {
    const newQuestions = []
    const grade = Number.parseInt(student.grade)

    // Adjust available shapes based on grade
    const availableShapes = grade <= 2 ? shapes.slice(0, 3) : grade <= 4 ? shapes.slice(0, 4) : shapes

    for (let i = 0; i < 10; i++) {
      const correctShape = availableShapes[Math.floor(Math.random() * availableShapes.length)]

      // Generate wrong answers
      const wrongAnswers = []
      while (wrongAnswers.length < 3) {
        const wrong = availableShapes[Math.floor(Math.random() * availableShapes.length)]
        if (wrong.name !== correctShape.name && !wrongAnswers.find((w) => w.name === wrong.name)) {
          wrongAnswers.push(wrong)
        }
      }

      const allAnswers = [correctShape, ...wrongAnswers].sort(() => Math.random() - 0.5)

      newQuestions.push({
        correctShape,
        options: allAnswers,
      })
    }

    setQuestions(newQuestions)
  }

  useEffect(() => {
    generateQuestions()
  }, [student.grade])

  const handleAnswer = (shapeName: string) => {
    setSelectedAnswer(shapeName)
    setShowResult(true)

    if (shapeName === questions[currentQuestion].correctShape.name) {
      setScore(score + 1)
    }
  }

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setSelectedAnswer(null)
      setShowResult(false)
    } else {
      setGameComplete(true)
      onComplete({
        gameType: "Formes et Géométrie",
        score,
        maxScore: questions.length,
      })
    }
  }

  const resetGame = () => {
    setCurrentQuestion(0)
    setScore(0)
    setSelectedAnswer(null)
    setShowResult(false)
    setGameComplete(false)
    generateQuestions()
  }

  if (questions.length === 0) {
    return <div>Chargement...</div>
  }

  if (gameComplete) {
    return (
      <Card className="max-w-2xl mx-auto">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <Trophy className="w-16 h-16 text-yellow-500" />
          </div>
          <CardTitle className="text-2xl text-purple-900">{t.gameComplete}</CardTitle>
        </CardHeader>
        <CardContent className="text-center space-y-6">
          <div className="text-6xl animate-bounce">{score >= 8 ? "🏆" : score >= 6 ? "🥈" : "🥉"}</div>

          <div>
            <p className="text-lg text-purple-700 mb-2">{t.finalScore}</p>
            <p className="text-3xl font-bold text-purple-900">
              {score} / {questions.length}
            </p>
            <Progress value={(score / questions.length) * 100} className="mt-4" />
          </div>

          <div className="flex justify-center space-x-4">
            <span className="text-4xl animate-pulse">📐</span>
            <span className="text-4xl animate-bounce">🔺</span>
            <span className="text-4xl animate-pulse">⭕</span>
          </div>

          <p className="text-purple-600">{score >= 8 ? t.wellDone : "Continue à t'entraîner !"}</p>

          <Button onClick={resetGame} className="bg-purple-600 hover:bg-purple-700">
            <RefreshCw className="w-4 h-4 mr-2" />
            {t.playAgain}
          </Button>
        </CardContent>
      </Card>
    )
  }

  const currentQ = questions[currentQuestion]

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <Card className="bg-gradient-to-r from-purple-500 to-pink-600 text-white">
        <CardContent className="p-6">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold mb-2 flex items-center">
                <Shapes className="w-8 h-8 mr-3" />
                {t.title}
              </h2>
              <p className="text-purple-100">
                {t.question} {currentQuestion + 1} {t.of} {questions.length}
              </p>
            </div>
            <div className="text-right">
              <p className="text-purple-100">{t.score}</p>
              <p className="text-2xl font-bold">{score}</p>
            </div>
          </div>
          <Progress value={((currentQuestion + 1) / questions.length) * 100} className="mt-4 bg-purple-400" />
        </CardContent>
      </Card>

      {/* Question */}
      <Card>
        <CardHeader>
          <CardTitle className="text-center text-purple-900">{t.identifyShape}</CardTitle>
        </CardHeader>
        <CardContent className="text-center space-y-6">
          {/* Shape Display */}
          <div className="bg-gray-50 p-8 rounded-lg">
            <svg width="200" height="200" className="mx-auto animate-pulse">
              {currentQ.correctShape.svg}
            </svg>
          </div>

          {/* Answer Options */}
          <div>
            <p className="text-purple-700 mb-4">{t.chooseShape}</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {currentQ.options.map((option: any) => (
                <Button
                  key={option.name}
                  variant={selectedAnswer === option.name ? "default" : "outline"}
                  onClick={() => !showResult && handleAnswer(option.name)}
                  disabled={showResult}
                  className={`h-20 flex flex-col items-center justify-center ${
                    showResult && option.name === currentQ.correctShape.name
                      ? "bg-green-500 hover:bg-green-600 text-white"
                      : showResult && selectedAnswer === option.name && option.name !== currentQ.correctShape.name
                        ? "bg-red-500 hover:bg-red-600 text-white"
                        : selectedAnswer === option.name
                          ? "bg-purple-600 hover:bg-purple-700"
                          : ""
                  }`}
                >
                  <svg width="30" height="30" className="mb-1">
                    {option.svg}
                  </svg>
                  <span className="text-sm">{t.shapes[option.name as keyof typeof t.shapes]}</span>
                </Button>
              ))}
            </div>
          </div>

          {/* Result */}
          {showResult && (
            <div className="space-y-4">
              <Badge
                className={`text-lg p-2 ${
                  selectedAnswer === currentQ.correctShape.name
                    ? "bg-green-100 text-green-800"
                    : "bg-red-100 text-red-800"
                }`}
              >
                {selectedAnswer === currentQ.correctShape.name ? (
                  <>
                    <Star className="w-4 h-4 mr-2" />
                    {t.correct}
                  </>
                ) : (
                  <>{t.incorrect}</>
                )}
              </Badge>

              <Button onClick={nextQuestion} className="bg-purple-600 hover:bg-purple-700" size="lg">
                {currentQuestion < questions.length - 1 ? t.next : t.finish}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
