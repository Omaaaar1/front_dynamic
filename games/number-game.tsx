"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Star, Trophy, Target, RefreshCw } from "lucide-react"

interface Student {
  id: string
  firstName: string
  lastName: string
  grade: string
  language: "fr" | "ar"
}

interface NumberGameProps {
  student: Student
  onComplete: (result: { gameType: string; score: number; maxScore: number }) => void
}

export default function NumberGame({ student, onComplete }: NumberGameProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [gameComplete, setGameComplete] = useState(false)
  const [questions, setQuestions] = useState<any[]>([])

  const translations = {
    fr: {
      title: "Jeu des Nombres",
      question: "Question",
      of: "sur",
      score: "Score",
      countObjects: "Combien d'objets vois-tu ?",
      chooseNumber: "Choisis le bon nombre",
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
      title: "لعبة الأرقام",
      question: "السؤال",
      of: "من",
      score: "النتيجة",
      countObjects: "كم عدد الأشياء التي تراها؟",
      chooseNumber: "اختر الرقم الصحيح",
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

  const generateQuestions = () => {
    const newQuestions = []
    const maxNumber = Number.parseInt(student.grade) <= 2 ? 10 : Number.parseInt(student.grade) <= 4 ? 20 : 50

    for (let i = 0; i < 10; i++) {
      const correctAnswer = Math.floor(Math.random() * maxNumber) + 1
      const objects = Array(correctAnswer).fill("🔵")

      // Generate wrong answers
      const wrongAnswers = []
      while (wrongAnswers.length < 3) {
        const wrong = Math.floor(Math.random() * maxNumber) + 1
        if (wrong !== correctAnswer && !wrongAnswers.includes(wrong)) {
          wrongAnswers.push(wrong)
        }
      }

      const allAnswers = [correctAnswer, ...wrongAnswers].sort(() => Math.random() - 0.5)

      newQuestions.push({
        objects,
        correctAnswer,
        options: allAnswers,
      })
    }

    setQuestions(newQuestions)
  }

  useEffect(() => {
    generateQuestions()
  }, [student.grade])

  const handleAnswer = (answer: number) => {
    setSelectedAnswer(answer)
    setShowResult(true)

    if (answer === questions[currentQuestion].correctAnswer) {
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
        gameType: "Jeu des Nombres",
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
            <span className="text-4xl animate-pulse">🦊</span>
            <span className="text-4xl animate-bounce">🐻</span>
            <span className="text-4xl animate-pulse">🦁</span>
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
      <Card className="bg-gradient-to-r from-blue-500 to-purple-600 text-white">
        <CardContent className="p-6">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold mb-2">{t.title}</h2>
              <p className="text-blue-100">
                {t.question} {currentQuestion + 1} {t.of} {questions.length}
              </p>
            </div>
            <div className="text-right">
              <p className="text-blue-100">{t.score}</p>
              <p className="text-2xl font-bold">{score}</p>
            </div>
          </div>
          <Progress value={((currentQuestion + 1) / questions.length) * 100} className="mt-4 bg-blue-400" />
        </CardContent>
      </Card>

      {/* Question */}
      <Card>
        <CardHeader>
          <CardTitle className="text-center text-purple-900">{t.countObjects}</CardTitle>
        </CardHeader>
        <CardContent className="text-center space-y-6">
          {/* Objects Display */}
          <div className="bg-gray-50 p-8 rounded-lg">
            <div className="flex flex-wrap justify-center gap-2 max-w-2xl mx-auto">
              {currentQ.objects.map((obj: string, index: number) => (
                <span key={index} className="text-3xl animate-pulse">
                  {obj}
                </span>
              ))}
            </div>
          </div>

          {/* Answer Options */}
          <div>
            <p className="text-purple-700 mb-4">{t.chooseNumber}</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {currentQ.options.map((option: number) => (
                <Button
                  key={option}
                  variant={selectedAnswer === option ? "default" : "outline"}
                  size="lg"
                  onClick={() => !showResult && handleAnswer(option)}
                  disabled={showResult}
                  className={`text-2xl h-16 ${
                    showResult && option === currentQ.correctAnswer
                      ? "bg-green-500 hover:bg-green-600 text-white"
                      : showResult && selectedAnswer === option && option !== currentQ.correctAnswer
                        ? "bg-red-500 hover:bg-red-600 text-white"
                        : selectedAnswer === option
                          ? "bg-purple-600 hover:bg-purple-700"
                          : ""
                  }`}
                >
                  {option}
                </Button>
              ))}
            </div>
          </div>

          {/* Result */}
          {showResult && (
            <div className="space-y-4">
              <Badge
                className={`text-lg p-2 ${
                  selectedAnswer === currentQ.correctAnswer ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                }`}
              >
                {selectedAnswer === currentQ.correctAnswer ? (
                  <>
                    <Star className="w-4 h-4 mr-2" />
                    {t.correct}
                  </>
                ) : (
                  <>
                    <Target className="w-4 h-4 mr-2" />
                    {t.incorrect}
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
