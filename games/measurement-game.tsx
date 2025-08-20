"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Star, Trophy, Ruler, RefreshCw } from "lucide-react"

interface Student {
  id: string
  firstName: string
  lastName: string
  grade: string
  language: "fr" | "ar"
}

interface MeasurementGameProps {
  student: Student
  onComplete: (result: { gameType: string; score: number; maxScore: number }) => void
}

export default function MeasurementGame({ student, onComplete }: MeasurementGameProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [userAnswer, setUserAnswer] = useState("")
  const [showResult, setShowResult] = useState(false)
  const [gameComplete, setGameComplete] = useState(false)
  const [questions, setQuestions] = useState<any[]>([])

  const translations = {
    fr: {
      title: "Mesures et Unités",
      question: "Question",
      of: "sur",
      score: "Score",
      measureObject: "Mesure cet objet",
      convertUnit: "Convertis cette mesure",
      yourAnswer: "Ta réponse",
      correct: "Correct !",
      incorrect: "Incorrect !",
      correctAnswer: "La bonne réponse était",
      next: "Suivant",
      finish: "Terminer",
      gameComplete: "Jeu terminé !",
      finalScore: "Score final",
      playAgain: "Rejouer",
      wellDone: "Bien joué !",
      submit: "Valider",
      units: {
        cm: "cm",
        m: "m",
        mm: "mm",
        g: "g",
        kg: "kg",
        ml: "ml",
        l: "l",
      },
    },
    ar: {
      title: "القياسات والوحدات",
      question: "السؤال",
      of: "من",
      score: "النتيجة",
      measureObject: "قس هذا الشيء",
      convertUnit: "حول هذا القياس",
      yourAnswer: "إجابتك",
      correct: "صحيح!",
      incorrect: "خطأ!",
      correctAnswer: "الإجابة الصحيحة كانت",
      next: "التالي",
      finish: "إنهاء",
      gameComplete: "انتهت اللعبة!",
      finalScore: "النتيجة النهائية",
      playAgain: "العب مرة أخرى",
      wellDone: "أحسنت!",
      submit: "إرسال",
      units: {
        cm: "سم",
        m: "م",
        mm: "مم",
        g: "غ",
        kg: "كغ",
        ml: "مل",
        l: "ل",
      },
    },
  }

  const t = translations[student.language]

  const objects = [
    { name: "Crayon", length: 15, unit: "cm", emoji: "✏️" },
    { name: "Règle", length: 30, unit: "cm", emoji: "📏" },
    { name: "Livre", length: 25, unit: "cm", emoji: "📚" },
    { name: "Table", length: 120, unit: "cm", emoji: "🪑" },
    { name: "Porte", length: 200, unit: "cm", emoji: "🚪" },
  ]

  const conversions = [
    { from: 100, fromUnit: "cm", to: 1, toUnit: "m" },
    { from: 1000, fromUnit: "mm", to: 1, toUnit: "m" },
    { from: 1000, fromUnit: "g", to: 1, toUnit: "kg" },
    { from: 1000, fromUnit: "ml", to: 1, toUnit: "l" },
    { from: 50, fromUnit: "cm", to: 0.5, toUnit: "m" },
    { from: 2000, fromUnit: "g", to: 2, toUnit: "kg" },
    { from: 500, fromUnit: "ml", to: 0.5, toUnit: "l" },
  ]

  const generateQuestions = () => {
    const newQuestions = []
    const grade = Number.parseInt(student.grade)

    for (let i = 0; i < 10; i++) {
      if (i < 5) {
        // Measurement questions
        const obj = objects[Math.floor(Math.random() * objects.length)]
        newQuestions.push({
          type: "measurement",
          object: obj,
          question: `${t.measureObject}: ${obj.name} ${obj.emoji}`,
          answer: obj.length,
          unit: obj.unit,
        })
      } else {
        // Conversion questions
        const conv = conversions[Math.floor(Math.random() * conversions.length)]
        newQuestions.push({
          type: "conversion",
          question: `${t.convertUnit}: ${conv.from} ${t.units[conv.fromUnit as keyof typeof t.units]} = ? ${t.units[conv.toUnit as keyof typeof t.units]}`,
          answer: conv.to,
          unit: conv.toUnit,
        })
      }
    }

    setQuestions(newQuestions.sort(() => Math.random() - 0.5))
  }

  useEffect(() => {
    generateQuestions()
  }, [student.grade])

  const handleSubmit = () => {
    const numAnswer = Number.parseFloat(userAnswer)
    setShowResult(true)

    if (Math.abs(numAnswer - questions[currentQuestion].answer) < 0.1) {
      setScore(score + 1)
    }
  }

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setUserAnswer("")
      setShowResult(false)
    } else {
      setGameComplete(true)
      onComplete({
        gameType: "Mesures et Unités",
        score,
        maxScore: questions.length,
      })
    }
  }

  const resetGame = () => {
    setCurrentQuestion(0)
    setScore(0)
    setUserAnswer("")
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
            <span className="text-4xl animate-pulse">📏</span>
            <span className="text-4xl animate-bounce">⚖️</span>
            <span className="text-4xl animate-pulse">🥤</span>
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
      <Card className="bg-gradient-to-r from-pink-500 to-purple-600 text-white">
        <CardContent className="p-6">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold mb-2 flex items-center">
                <Ruler className="w-8 h-8 mr-3" />
                {t.title}
              </h2>
              <p className="text-pink-100">
                {t.question} {currentQuestion + 1} {t.of} {questions.length}
              </p>
            </div>
            <div className="text-right">
              <p className="text-pink-100">{t.score}</p>
              <p className="text-2xl font-bold">{score}</p>
            </div>
          </div>
          <Progress value={((currentQuestion + 1) / questions.length) * 100} className="mt-4 bg-pink-400" />
        </CardContent>
      </Card>

      {/* Question */}
      <Card>
        <CardHeader>
          <CardTitle className="text-center text-purple-900">{currentQ.question}</CardTitle>
        </CardHeader>
        <CardContent className="text-center space-y-6">
          {/* Visual Display */}
          <div className="bg-gray-50 p-8 rounded-lg">
            {currentQ.type === "measurement" ? (
              <div className="flex flex-col items-center space-y-4">
                <div className="text-8xl animate-pulse">{currentQ.object.emoji}</div>
                <div className="flex items-center space-x-2">
                  <div className="w-32 h-2 bg-yellow-400 rounded"></div>
                  <span className="text-2xl">📏</span>
                </div>
              </div>
            ) : (
              <div className="text-4xl font-bold text-purple-900 animate-bounce">{currentQ.question}</div>
            )}
          </div>

          {/* Answer Input */}
          <div className="max-w-xs mx-auto">
            <label className="block text-purple-700 mb-2">{t.yourAnswer}</label>
            <div className="flex items-center space-x-2">
              <Input
                type="number"
                step="0.1"
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                disabled={showResult}
                className="text-center text-2xl h-16 border-purple-200 focus:border-purple-500"
                placeholder="?"
              />
              <span className="text-lg font-medium text-purple-700">
                {t.units[currentQ.unit as keyof typeof t.units]}
              </span>
            </div>
          </div>

          {!showResult && (
            <Button
              onClick={handleSubmit}
              disabled={!userAnswer}
              className="bg-purple-600 hover:bg-purple-700"
              size="lg"
            >
              {t.submit}
            </Button>
          )}

          {/* Result */}
          {showResult && (
            <div className="space-y-4">
              <Badge
                className={`text-lg p-2 ${
                  Math.abs(Number.parseFloat(userAnswer) - currentQ.answer) < 0.1
                    ? "bg-green-100 text-green-800"
                    : "bg-red-100 text-red-800"
                }`}
              >
                {Math.abs(Number.parseFloat(userAnswer) - currentQ.answer) < 0.1 ? (
                  <>
                    <Star className="w-4 h-4 mr-2" />
                    {t.correct}
                  </>
                ) : (
                  <>
                    {t.incorrect} - {t.correctAnswer}: {currentQ.answer}{" "}
                    {t.units[currentQ.unit as keyof typeof t.units]}
                  </>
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
