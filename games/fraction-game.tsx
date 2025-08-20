"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Star, Trophy, Pizza, RefreshCw } from "lucide-react"

interface Student {
  id: string
  firstName: string
  lastName: string
  grade: string
  language: "fr" | "ar"
}

interface FractionGameProps {
  student: Student
  onComplete: (result: { gameType: string; score: number; maxScore: number }) => void
}

export default function FractionGame({ student, onComplete }: FractionGameProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [gameComplete, setGameComplete] = useState(false)
  const [questions, setQuestions] = useState<any[]>([])

  const translations = {
    fr: {
      title: "Fractions Amusantes",
      question: "Question",
      of: "sur",
      score: "Score",
      identifyFraction: "Quelle fraction est colorée ?",
      chooseFraction: "Choisis la bonne fraction",
      correct: "Correct !",
      incorrect: "Incorrect !",
      next: "Suivant",
      finish: "Terminer",
      gameComplete: "Jeu terminé !",
      finalScore: "Score final",
      playAgain: "Rejouer",
      wellDone: "Bien joué !",
    },
    ar: {
      title: "الكسور الممتعة",
      question: "السؤال",
      of: "من",
      score: "النتيجة",
      identifyFraction: "ما هو الكسر الملون؟",
      chooseFraction: "اختر الكسر الصحيح",
      correct: "صحيح!",
      incorrect: "خطأ!",
      next: "التالي",
      finish: "إنهاء",
      gameComplete: "انتهت اللعبة!",
      finalScore: "النتيجة النهائية",
      playAgain: "العب مرة أخرى",
      wellDone: "أحسنت!",
    },
  }

  const t = translations[student.language]

  const fractions = [
    { numerator: 1, denominator: 2, display: "1/2" },
    { numerator: 1, denominator: 3, display: "1/3" },
    { numerator: 2, denominator: 3, display: "2/3" },
    { numerator: 1, denominator: 4, display: "1/4" },
    { numerator: 3, denominator: 4, display: "3/4" },
    { numerator: 1, denominator: 5, display: "1/5" },
    { numerator: 2, denominator: 5, display: "2/5" },
    { numerator: 3, denominator: 5, display: "3/5" },
    { numerator: 4, denominator: 5, display: "4/5" },
    { numerator: 1, denominator: 6, display: "1/6" },
  ]

  const generateQuestions = () => {
    const newQuestions = []
    const grade = Number.parseInt(student.grade)

    // Adjust available fractions based on grade
    const availableFractions = grade <= 3 ? fractions.slice(0, 5) : fractions

    for (let i = 0; i < 10; i++) {
      const correctFraction = availableFractions[Math.floor(Math.random() * availableFractions.length)]

      // Generate wrong answers
      const wrongAnswers = []
      while (wrongAnswers.length < 3) {
        const wrong = availableFractions[Math.floor(Math.random() * availableFractions.length)]
        if (wrong.display !== correctFraction.display && !wrongAnswers.find((w) => w.display === wrong.display)) {
          wrongAnswers.push(wrong)
        }
      }

      const allAnswers = [correctFraction, ...wrongAnswers].sort(() => Math.random() - 0.5)

      newQuestions.push({
        correctFraction,
        options: allAnswers,
      })
    }

    setQuestions(newQuestions)
  }

  useEffect(() => {
    generateQuestions()
  }, [student.grade])

  const renderFractionCircle = (fraction: any, isCorrect = false) => {
    const { numerator, denominator } = fraction
    const angle = (360 / denominator) * numerator

    return (
      <div className="relative w-32 h-32 mx-auto">
        <svg width="128" height="128" className="transform -rotate-90">
          <circle cx="64" cy="64" r="60" fill="none" stroke="#e5e7eb" strokeWidth="4" />
          <circle
            cx="64"
            cy="64"
            r="60"
            fill="none"
            stroke={isCorrect ? "#10b981" : "#f59e0b"}
            strokeWidth="4"
            strokeDasharray={`${(angle / 360) * 377} 377`}
            className="transition-all duration-500"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-2xl">🍕</span>
        </div>
      </div>
    )
  }

  const handleAnswer = (answer: string) => {
    setSelectedAnswer(answer)
    setShowResult(true)

    if (answer === questions[currentQuestion].correctFraction.display) {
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
        gameType: "Fractions Amusantes",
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
            <span className="text-4xl animate-pulse">🍕</span>
            <span className="text-4xl animate-bounce">🎂</span>
            <span className="text-4xl animate-pulse">🍰</span>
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
      <Card className="bg-gradient-to-r from-orange-500 to-red-600 text-white">
        <CardContent className="p-6">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold mb-2 flex items-center">
                <Pizza className="w-8 h-8 mr-3" />
                {t.title}
              </h2>
              <p className="text-orange-100">
                {t.question} {currentQuestion + 1} {t.of} {questions.length}
              </p>
            </div>
            <div className="text-right">
              <p className="text-orange-100">{t.score}</p>
              <p className="text-2xl font-bold">{score}</p>
            </div>
          </div>
          <Progress value={((currentQuestion + 1) / questions.length) * 100} className="mt-4 bg-orange-400" />
        </CardContent>
      </Card>

      {/* Question */}
      <Card>
        <CardHeader>
          <CardTitle className="text-center text-purple-900">{t.identifyFraction}</CardTitle>
        </CardHeader>
        <CardContent className="text-center space-y-6">
          {/* Fraction Display */}
          <div className="bg-gray-50 p-8 rounded-lg">{renderFractionCircle(currentQ.correctFraction)}</div>

          {/* Answer Options */}
          <div>
            <p className="text-purple-700 mb-4">{t.chooseFraction}</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {currentQ.options.map((option: any) => (
                <Button
                  key={option.display}
                  variant={selectedAnswer === option.display ? "default" : "outline"}
                  size="lg"
                  onClick={() => !showResult && handleAnswer(option.display)}
                  disabled={showResult}
                  className={`text-2xl h-16 ${
                    showResult && option.display === currentQ.correctFraction.display
                      ? "bg-green-500 hover:bg-green-600 text-white"
                      : showResult &&
                          selectedAnswer === option.display &&
                          option.display !== currentQ.correctFraction.display
                        ? "bg-red-500 hover:bg-red-600 text-white"
                        : selectedAnswer === option.display
                          ? "bg-purple-600 hover:bg-purple-700"
                          : ""
                  }`}
                >
                  {option.display}
                </Button>
              ))}
            </div>
          </div>

          {/* Result */}
          {showResult && (
            <div className="space-y-4">
              <Badge
                className={`text-lg p-2 ${
                  selectedAnswer === currentQ.correctFraction.display
                    ? "bg-green-100 text-green-800"
                    : "bg-red-100 text-red-800"
                }`}
              >
                {selectedAnswer === currentQ.correctFraction.display ? (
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
