"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Star, Trophy, Brain, RefreshCw, Timer } from "lucide-react"

interface Student {
  id: string
  firstName: string
  lastName: string
  grade: string
  language: "fr" | "ar"
}

interface QuizGameProps {
  student: Student
  onComplete: (result: { gameType: string; score: number; maxScore: number }) => void
}

export default function QuizGame({ student, onComplete }: QuizGameProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [gameComplete, setGameComplete] = useState(false)
  const [questions, setQuestions] = useState<any[]>([])
  const [timeLeft, setTimeLeft] = useState(30)
  const [timerActive, setTimerActive] = useState(true)

  const translations = {
    fr: {
      title: "Quiz Mathématiques",
      question: "Question",
      of: "sur",
      score: "Score",
      timeLeft: "Temps restant",
      seconds: "secondes",
      correct: "Correct !",
      incorrect: "Incorrect !",
      timeUp: "Temps écoulé !",
      next: "Suivant",
      finish: "Terminer",
      gameComplete: "Quiz terminé !",
      finalScore: "Score final",
      playAgain: "Rejouer",
      wellDone: "Bien joué !",
      chooseAnswer: "Choisis la bonne réponse",
    },
    ar: {
      title: "اختبار الرياضيات",
      question: "السؤال",
      of: "من",
      score: "النتيجة",
      timeLeft: "الوقت المتبقي",
      seconds: "ثانية",
      correct: "صحيح!",
      incorrect: "خطأ!",
      timeUp: "انتهى الوقت!",
      next: "التالي",
      finish: "إنهاء",
      gameComplete: "انتهى الاختبار!",
      finalScore: "النتيجة النهائية",
      playAgain: "العب مرة أخرى",
      wellDone: "أحسنت!",
      chooseAnswer: "اختر الإجابة الصحيحة",
    },
  }

  const t = translations[student.language]

  const quizQuestions = {
    fr: [
      {
        question: "Combien font 7 + 5 ?",
        options: ["11", "12", "13", "14"],
        correct: "12",
        category: "addition",
      },
      {
        question: "Quelle est la forme qui a 3 côtés ?",
        options: ["Carré", "Triangle", "Cercle", "Rectangle"],
        correct: "Triangle",
        category: "géométrie",
      },
      {
        question: "Combien font 15 - 8 ?",
        options: ["6", "7", "8", "9"],
        correct: "7",
        category: "soustraction",
      },
      {
        question: "Quelle fraction représente la moitié ?",
        options: ["1/3", "1/2", "1/4", "2/3"],
        correct: "1/2",
        category: "fractions",
      },
      {
        question: "Combien font 4 × 6 ?",
        options: ["20", "22", "24", "26"],
        correct: "24",
        category: "multiplication",
      },
      {
        question: "Combien de centimètres dans 1 mètre ?",
        options: ["10", "100", "1000", "10000"],
        correct: "100",
        category: "mesures",
      },
      {
        question: "Quel nombre vient après 99 ?",
        options: ["100", "101", "110", "200"],
        correct: "100",
        category: "nombres",
      },
      {
        question: "Combien font 20 ÷ 4 ?",
        options: ["4", "5", "6", "8"],
        correct: "5",
        category: "division",
      },
      {
        question: "Combien d'angles a un carré ?",
        options: ["2", "3", "4", "5"],
        correct: "4",
        category: "géométrie",
      },
      {
        question: "Si j'ai 10 bonbons et j'en mange 3, combien m'en reste-t-il ?",
        options: ["6", "7", "8", "9"],
        correct: "7",
        category: "problèmes",
      },
    ],
    ar: [
      {
        question: "كم يساوي 7 + 5؟",
        options: ["11", "12", "13", "14"],
        correct: "12",
        category: "جمع",
      },
      {
        question: "ما هو الشكل الذي له 3 أضلاع؟",
        options: ["مربع", "مثلث", "دائرة", "مستطيل"],
        correct: "مثلث",
        category: "هندسة",
      },
      {
        question: "كم يساوي 15 - 8؟",
        options: ["6", "7", "8", "9"],
        correct: "7",
        category: "طرح",
      },
      {
        question: "أي كسر يمثل النصف؟",
        options: ["1/3", "1/2", "1/4", "2/3"],
        correct: "1/2",
        category: "كسور",
      },
      {
        question: "كم يساوي 4 × 6؟",
        options: ["20", "22", "24", "26"],
        correct: "24",
        category: "ضرب",
      },
      {
        question: "كم سنتيمتر في المتر الواحد؟",
        options: ["10", "100", "1000", "10000"],
        correct: "100",
        category: "قياسات",
      },
      {
        question: "ما هو العدد الذي يأتي بعد 99؟",
        options: ["100", "101", "110", "200"],
        correct: "100",
        category: "أرقام",
      },
      {
        question: "كم يساوي 20 ÷ 4؟",
        options: ["4", "5", "6", "8"],
        correct: "5",
        category: "قسمة",
      },
      {
        question: "كم زاوية للمربع؟",
        options: ["2", "3", "4", "5"],
        correct: "4",
        category: "هندسة",
      },
      {
        question: "إذا كان لدي 10 حلوى وأكلت 3، كم بقي معي؟",
        options: ["6", "7", "8", "9"],
        correct: "7",
        category: "مسائل",
      },
    ],
  }

  const generateQuestions = () => {
    const availableQuestions = quizQuestions[student.language]
    const selectedQuestions = availableQuestions.sort(() => Math.random() - 0.5).slice(0, 10)

    setQuestions(selectedQuestions)
  }

  useEffect(() => {
    generateQuestions()
  }, [student.language])

  useEffect(() => {
    if (timerActive && timeLeft > 0 && !showResult) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000)
      return () => clearTimeout(timer)
    } else if (timeLeft === 0 && !showResult) {
      setShowResult(true)
      setTimerActive(false)
    }
  }, [timeLeft, timerActive, showResult])

  const handleAnswer = (answer: string) => {
    setSelectedAnswer(answer)
    setShowResult(true)
    setTimerActive(false)

    if (answer === questions[currentQuestion].correct) {
      setScore(score + 1)
    }
  }

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setSelectedAnswer(null)
      setShowResult(false)
      setTimeLeft(30)
      setTimerActive(true)
    } else {
      setGameComplete(true)
      onComplete({
        gameType: "Quiz Mathématiques",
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
    setTimeLeft(30)
    setTimerActive(true)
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
            <span className="text-4xl animate-pulse">🧠</span>
            <span className="text-4xl animate-bounce">⚡</span>
            <span className="text-4xl animate-pulse">🎯</span>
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
      <Card className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white">
        <CardContent className="p-6">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold mb-2 flex items-center">
                <Brain className="w-8 h-8 mr-3" />
                {t.title}
              </h2>
              <p className="text-purple-100">
                {t.question} {currentQuestion + 1} {t.of} {questions.length}
              </p>
            </div>
            <div className="text-right">
              <div className="flex items-center space-x-4">
                <div>
                  <p className="text-purple-100">{t.score}</p>
                  <p className="text-2xl font-bold">{score}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <Timer className="w-5 h-5" />
                  <div>
                    <p className="text-purple-100 text-sm">{t.timeLeft}</p>
                    <p className={`text-xl font-bold ${timeLeft <= 10 ? "text-red-300" : ""}`}>{timeLeft}s</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex space-x-2 mt-4">
            <Progress value={((currentQuestion + 1) / questions.length) * 100} className="flex-1 bg-purple-400" />
            <Progress value={(timeLeft / 30) * 100} className="w-20 bg-purple-400" />
          </div>
        </CardContent>
      </Card>

      {/* Question */}
      <Card>
        <CardHeader>
          <CardTitle className="text-center text-purple-900">
            <Badge className="bg-purple-100 text-purple-800 mb-4">{currentQ.category}</Badge>
            <div>{currentQ.question}</div>
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center space-y-6">
          {/* Answer Options */}
          <div>
            <p className="text-purple-700 mb-4">{t.chooseAnswer}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentQ.options.map((option: string, index: number) => (
                <Button
                  key={option}
                  variant={selectedAnswer === option ? "default" : "outline"}
                  size="lg"
                  onClick={() => !showResult && handleAnswer(option)}
                  disabled={showResult || timeLeft === 0}
                  className={`text-lg h-16 ${
                    showResult && option === currentQ.correct
                      ? "bg-green-500 hover:bg-green-600 text-white"
                      : showResult && selectedAnswer === option && option !== currentQ.correct
                        ? "bg-red-500 hover:bg-red-600 text-white"
                        : selectedAnswer === option
                          ? "bg-purple-600 hover:bg-purple-700"
                          : ""
                  }`}
                >
                  <span className="mr-2 font-bold">{String.fromCharCode(65 + index)}.</span>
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
                  timeLeft === 0
                    ? "bg-orange-100 text-orange-800"
                    : selectedAnswer === currentQ.correct
                      ? "bg-green-100 text-green-800"
                      : "bg-red-100 text-red-800"
                }`}
              >
                {timeLeft === 0 ? (
                  <>
                    <Timer className="w-4 h-4 mr-2" />
                    {t.timeUp}
                  </>
                ) : selectedAnswer === currentQ.correct ? (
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
