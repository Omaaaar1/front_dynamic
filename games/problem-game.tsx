"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Star, Trophy, Puzzle, RefreshCw } from "lucide-react"

interface Student {
  id: string
  firstName: string
  lastName: string
  grade: string
  language: "fr" | "ar"
}

interface ProblemGameProps {
  student: Student
  onComplete: (result: { gameType: string; score: number; maxScore: number }) => void
}

export default function ProblemGame({ student, onComplete }: ProblemGameProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [userAnswer, setUserAnswer] = useState("")
  const [showResult, setShowResult] = useState(false)
  const [gameComplete, setGameComplete] = useState(false)
  const [questions, setQuestions] = useState<any[]>([])

  const translations = {
    fr: {
      title: "Résolution de Problèmes",
      question: "Question",
      of: "sur",
      score: "Score",
      solveProblem: "Résous ce problème",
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
    },
    ar: {
      title: "حل المسائل",
      question: "السؤال",
      of: "من",
      score: "النتيجة",
      solveProblem: "حل هذه المسألة",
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
    },
  }

  const t = translations[student.language]

  const problemTemplates = {
    fr: [
      {
        text: "Marie a {a} bonbons. Elle en donne {b} à son frère. Combien lui reste-t-il de bonbons ?",
        operation: "subtraction",
        emoji: "🍬",
      },
      {
        text: "Paul achète {a} paquets de {b} biscuits chacun. Combien a-t-il de biscuits au total ?",
        operation: "multiplication",
        emoji: "🍪",
      },
      {
        text: "Dans une classe, il y a {a} filles et {b} garçons. Combien y a-t-il d'élèves en tout ?",
        operation: "addition",
        emoji: "👥",
      },
      {
        text: "Un fermier a {a} œufs. Il les met dans des boîtes de {b} œufs. Combien de boîtes peut-il remplir ?",
        operation: "division",
        emoji: "🥚",
      },
      {
        text: "Sophie a {a} euros. Elle achète un livre à {b} euros. Combien d'argent lui reste-t-il ?",
        operation: "subtraction",
        emoji: "💰",
      },
      {
        text: "Il y a {a} rangées de {b} chaises dans une salle. Combien y a-t-il de chaises au total ?",
        operation: "multiplication",
        emoji: "🪑",
      },
      {
        text: "Tom collectionne {a} cartes le lundi et {b} cartes le mardi. Combien de cartes a-t-il collectionnées ?",
        operation: "addition",
        emoji: "🃏",
      },
      {
        text: "Une pizza est coupée en {a} parts égales. {b} personnes se partagent la pizza. Combien de parts chacun aura-t-il ?",
        operation: "division",
        emoji: "🍕",
      },
    ],
    ar: [
      {
        text: "لدى مريم {a} حلوى. أعطت {b} منها لأخيها. كم حلوى بقيت معها؟",
        operation: "subtraction",
        emoji: "🍬",
      },
      {
        text: "اشترى بول {a} علب من البسكويت، كل علبة تحتوي على {b} بسكويتة. كم بسكويتة لديه في المجموع؟",
        operation: "multiplication",
        emoji: "🍪",
      },
      {
        text: "في الصف يوجد {a} بنات و {b} أولاد. كم عدد الطلاب في المجموع؟",
        operation: "addition",
        emoji: "👥",
      },
      {
        text: "لدى المزارع {a} بيضة. يضعها في علب تحتوي كل منها على {b} بيضات. كم علبة يمكنه ملؤها؟",
        operation: "division",
        emoji: "🥚",
      },
      {
        text: "لدى صوفيا {a} يورو. اشترت كتاباً بـ {b} يورو. كم يورو بقي معها؟",
        operation: "subtraction",
        emoji: "💰",
      },
      {
        text: "يوجد {a} صفوف من الكراسي، كل صف يحتوي على {b} كرسي. كم عدد الكراسي في المجموع؟",
        operation: "multiplication",
        emoji: "🪑",
      },
      {
        text: "جمع توم {a} بطاقة يوم الاثنين و {b} بطاقة يوم الثلاثاء. كم بطاقة جمع في المجموع؟",
        operation: "addition",
        emoji: "🃏",
      },
      {
        text: "قُطعت البيتزا إلى {a} قطع متساوية. تقاسمها {b} أشخاص. كم قطعة سيحصل كل شخص؟",
        operation: "division",
        emoji: "🍕",
      },
    ],
  }

  const generateQuestions = () => {
    const newQuestions = []
    const grade = Number.parseInt(student.grade)
    const templates = problemTemplates[student.language]

    for (let i = 0; i < 10; i++) {
      const template = templates[Math.floor(Math.random() * templates.length)]
      let a, b, answer

      switch (template.operation) {
        case "addition":
          a = Math.floor(Math.random() * (grade <= 2 ? 10 : grade <= 4 ? 20 : 50)) + 1
          b = Math.floor(Math.random() * (grade <= 2 ? 10 : grade <= 4 ? 20 : 50)) + 1
          answer = a + b
          break
        case "subtraction":
          a = Math.floor(Math.random() * (grade <= 2 ? 15 : grade <= 4 ? 30 : 60)) + 5
          b = Math.floor(Math.random() * a) + 1
          answer = a - b
          break
        case "multiplication":
          a = Math.floor(Math.random() * (grade <= 2 ? 5 : grade <= 4 ? 8 : 12)) + 1
          b = Math.floor(Math.random() * (grade <= 2 ? 5 : grade <= 4 ? 8 : 12)) + 1
          answer = a * b
          break
        case "division":
          b = Math.floor(Math.random() * (grade <= 2 ? 5 : grade <= 4 ? 8 : 10)) + 2
          answer = Math.floor(Math.random() * (grade <= 2 ? 5 : grade <= 4 ? 8 : 10)) + 1
          a = b * answer
          break
        default:
          a = 1
          b = 1
          answer = 2
      }

      const problemText = template.text.replace("{a}", a.toString()).replace("{b}", b.toString())

      newQuestions.push({
        text: problemText,
        answer,
        operation: template.operation,
        emoji: template.emoji,
        values: { a, b },
      })
    }

    setQuestions(newQuestions)
  }

  useEffect(() => {
    generateQuestions()
  }, [student.grade])

  const handleSubmit = () => {
    const numAnswer = Number.parseInt(userAnswer)
    setShowResult(true)

    if (numAnswer === questions[currentQuestion].answer) {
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
        gameType: "Résolution de Problèmes",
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
            <span className="text-4xl animate-pulse">🧩</span>
            <span className="text-4xl animate-bounce">🧠</span>
            <span className="text-4xl animate-pulse">💡</span>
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
      <Card className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white">
        <CardContent className="p-6">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold mb-2 flex items-center">
                <Puzzle className="w-8 h-8 mr-3" />
                {t.title}
              </h2>
              <p className="text-indigo-100">
                {t.question} {currentQuestion + 1} {t.of} {questions.length}
              </p>
            </div>
            <div className="text-right">
              <p className="text-indigo-100">{t.score}</p>
              <p className="text-2xl font-bold">{score}</p>
            </div>
          </div>
          <Progress value={((currentQuestion + 1) / questions.length) * 100} className="mt-4 bg-indigo-400" />
        </CardContent>
      </Card>

      {/* Question */}
      <Card>
        <CardHeader>
          <CardTitle className="text-center text-purple-900">{t.solveProblem}</CardTitle>
        </CardHeader>
        <CardContent className="text-center space-y-6">
          {/* Problem Display */}
          <div className="bg-gray-50 p-8 rounded-lg">
            <div className="text-6xl mb-4 animate-bounce">{currentQ.emoji}</div>
            <p className="text-lg text-purple-900 leading-relaxed max-w-2xl mx-auto">{currentQ.text}</p>
          </div>

          {/* Answer Input */}
          <div className="max-w-xs mx-auto">
            <label className="block text-purple-700 mb-2">{t.yourAnswer}</label>
            <Input
              type="number"
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              disabled={showResult}
              className="text-center text-2xl h-16 border-purple-200 focus:border-purple-500"
              placeholder="?"
            />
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
                  Number.parseInt(userAnswer) === currentQ.answer
                    ? "bg-green-100 text-green-800"
                    : "bg-red-100 text-red-800"
                }`}
              >
                {Number.parseInt(userAnswer) === currentQ.answer ? (
                  <>
                    <Star className="w-4 h-4 mr-2" />
                    {t.correct}
                  </>
                ) : (
                  <>
                    {t.incorrect} - {t.correctAnswer}: {currentQ.answer}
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
