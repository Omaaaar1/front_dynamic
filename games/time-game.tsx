"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Star, Trophy, Clock, RefreshCw } from "lucide-react"

interface Student {
  id: string
  firstName: string
  lastName: string
  grade: string
  language: "fr" | "ar"
}

interface TimeGameProps {
  student: Student
  onComplete: (result: { gameType: string; score: number; maxScore: number }) => void
}

export default function TimeGame({ student, onComplete }: TimeGameProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [gameComplete, setGameComplete] = useState(false)
  const [questions, setQuestions] = useState<any[]>([])

  const translations = {
    fr: {
      title: "L'Heure et le Temps",
      question: "Question",
      of: "sur",
      score: "Score",
      readTime: "Quelle heure est-il ?",
      chooseTime: "Choisis la bonne heure",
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
      title: "الوقت والساعة",
      question: "السؤال",
      of: "من",
      score: "النتيجة",
      readTime: "كم الساعة؟",
      chooseTime: "اختر الوقت الصحيح",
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

  // Modifier la fonction generateQuestions pour adapter selon le niveau
  const generateQuestions = () => {
    const newQuestions = []
    const grade = Number.parseInt(student.grade)

    // Restriction: jeu d'heure seulement pour niveaux 5 et 6
    if (grade < 5) {
      // Pour les niveaux 1-4, créer des questions plus simples sur le temps
      const simpleTimeQuestions = [
        {
          type: "simple",
          question:
            grade <= 2
              ? "Quand mange-t-on le petit-déjeuner ?"
              : "À quel moment de la journée mange-t-on le petit-déjeuner ?",
          options: ["Le matin", "L'après-midi", "Le soir", "La nuit"],
          correct: "Le matin",
          emoji: "🌅",
        },
        {
          type: "simple",
          question: grade <= 2 ? "Quand dort-on ?" : "À quel moment dort-on généralement ?",
          options: ["Le matin", "L'après-midi", "Le soir", "La nuit"],
          correct: "La nuit",
          emoji: "🌙",
        },
        {
          type: "simple",
          question: grade <= 2 ? "Combien de jours dans une semaine ?" : "Une semaine contient combien de jours ?",
          options: ["5", "6", "7", "8"],
          correct: "7",
          emoji: "📅",
        },
      ]

      setQuestions(simpleTimeQuestions)
      return
    }

    // Code original pour niveaux 5 et 6
    for (let i = 0; i < 10; i++) {
      let hour, minute, timeString, wrongAnswers

      if (grade === 5) {
        // Heures simples et demi-heures pour niveau 5
        hour = Math.floor(Math.random() * 12) + 1
        minute = Math.random() > 0.5 ? 0 : 30
        timeString = minute === 0 ? `${hour}:00` : `${hour}:30`

        wrongAnswers = []
        while (wrongAnswers.length < 3) {
          const wrongHour = Math.floor(Math.random() * 12) + 1
          const wrongMinute = Math.random() > 0.5 ? 0 : 30
          const wrongTime = wrongMinute === 0 ? `${wrongHour}:00` : `${wrongHour}:30`
          if (wrongTime !== timeString && !wrongAnswers.includes(wrongTime)) {
            wrongAnswers.push(wrongTime)
          }
        }
      } else {
        // Quarts d'heure et temps complexes pour niveau 6
        hour = Math.floor(Math.random() * 12) + 1
        const minutes = [0, 15, 30, 45]
        minute = minutes[Math.floor(Math.random() * minutes.length)]
        timeString = `${hour}:${minute.toString().padStart(2, "0")}`

        wrongAnswers = []
        while (wrongAnswers.length < 3) {
          const wrongHour = Math.floor(Math.random() * 12) + 1
          const wrongMinute = minutes[Math.floor(Math.random() * minutes.length)]
          const wrongTime = `${wrongHour}:${wrongMinute.toString().padStart(2, "0")}`
          if (wrongTime !== timeString && !wrongAnswers.includes(wrongTime)) {
            wrongAnswers.push(wrongTime)
          }
        }
      }

      const allAnswers = [timeString, ...wrongAnswers].sort(() => Math.random() - 0.5)

      newQuestions.push({
        hour,
        minute,
        correctTime: timeString,
        options: allAnswers,
        type: "clock",
      })
    }

    setQuestions(newQuestions)
  }

  useEffect(() => {
    generateQuestions()
  }, [student.grade])

  const renderClock = (hour: number, minute: number) => {
    const hourAngle = (hour % 12) * 30 + (minute / 60) * 30
    const minuteAngle = minute * 6

    return (
      <div className="relative w-48 h-48 mx-auto">
        <svg width="192" height="192" className="absolute inset-0">
          {/* Clock face */}
          <circle cx="96" cy="96" r="90" fill="white" stroke="#374151" strokeWidth="4" />

          {/* Hour markers */}
          {[...Array(12)].map((_, i) => {
            const angle = i * 30 * (Math.PI / 180)
            const x1 = 96 + 75 * Math.sin(angle)
            const y1 = 96 - 75 * Math.cos(angle)
            const x2 = 96 + 85 * Math.sin(angle)
            const y2 = 96 - 85 * Math.cos(angle)

            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#374151" strokeWidth="2" />
          })}

          {/* Numbers */}
          {[...Array(12)].map((_, i) => {
            const number = i === 0 ? 12 : i
            const angle = i * 30 * (Math.PI / 180)
            const x = 96 + 65 * Math.sin(angle)
            const y = 96 - 65 * Math.cos(angle)

            return (
              <text
                key={i}
                x={x}
                y={y}
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize="14"
                fontWeight="bold"
                fill="#374151"
              >
                {number}
              </text>
            )
          })}

          {/* Hour hand */}
          <line
            x1="96"
            y1="96"
            x2={96 + 40 * Math.sin((hourAngle * Math.PI) / 180)}
            y2={96 - 40 * Math.cos((hourAngle * Math.PI) / 180)}
            stroke="#DC2626"
            strokeWidth="4"
            strokeLinecap="round"
          />

          {/* Minute hand */}
          <line
            x1="96"
            y1="96"
            x2={96 + 65 * Math.sin((minuteAngle * Math.PI) / 180)}
            y2={96 - 65 * Math.cos((minuteAngle * Math.PI) / 180)}
            stroke="#1F2937"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Center dot */}
          <circle cx="96" cy="96" r="4" fill="#374151" />
        </svg>
      </div>
    )
  }

  // Modifier le rendu pour les questions simples
  const renderSimpleQuestion = (question: any) => {
    return (
      <div className="bg-gray-50 p-8 rounded-lg">
        <div className="text-8xl mb-4 animate-bounce">{question.emoji}</div>
        <p className="text-xl text-purple-900">{question.question}</p>
      </div>
    )
  }

  const handleAnswer = (answer: string) => {
    setSelectedAnswer(answer)
    setShowResult(true)

    const correctAnswer = currentQ.type === "simple" ? currentQ.correct : currentQ.correctTime
    if (answer === correctAnswer) {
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
        gameType: "L'Heure et le Temps",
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
            <span className="text-4xl animate-pulse">🕐</span>
            <span className="text-4xl animate-bounce">⏰</span>
            <span className="text-4xl animate-pulse">⌚</span>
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
      <Card className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white">
        <CardContent className="p-6">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold mb-2 flex items-center">
                <Clock className="w-8 h-8 mr-3" />
                {t.title}
              </h2>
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
          <CardTitle className="text-center text-purple-900">{t.readTime}</CardTitle>
        </CardHeader>
        <CardContent className="text-center space-y-6">
          {/* Question Display */}
          {currentQ.type === "simple" ? (
            renderSimpleQuestion(currentQ)
          ) : (
            <div className="bg-gray-50 p-8 rounded-lg">{renderClock(currentQ.hour, currentQ.minute)}</div>
          )}

          {/* Answer Options */}
          <div>
            <p className="text-purple-700 mb-4">{t.chooseTime}</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {currentQ.type === "simple"
                ? currentQ.options
                : currentQ.options.map((option: string) => (
                    <Button
                      key={option}
                      variant={selectedAnswer === option ? "default" : "outline"}
                      size="lg"
                      onClick={() => !showResult && handleAnswer(option)}
                      disabled={showResult}
                      className={`text-2xl h-16 ${
                        showResult && option === (currentQ.type === "simple" ? currentQ.correct : currentQ.correctTime)
                          ? "bg-green-500 hover:bg-green-600 text-white"
                          : showResult &&
                              selectedAnswer === option &&
                              option !== (currentQ.type === "simple" ? currentQ.correct : currentQ.correctTime)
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
                  selectedAnswer === (currentQ.type === "simple" ? currentQ.correct : currentQ.correctTime)
                    ? "bg-green-100 text-green-800"
                    : "bg-red-100 text-red-800"
                }`}
              >
                {selectedAnswer === (currentQ.type === "simple" ? currentQ.correct : currentQ.correctTime) ? (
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
