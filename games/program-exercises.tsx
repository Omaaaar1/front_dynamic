"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Star, Trophy, BookOpen, RefreshCw } from "lucide-react"

interface Student {
  id: string
  firstName: string
  lastName: string
  grade: string
  language: "fr" | "ar"
}

interface ProgramExercisesProps {
  student: Student
  onComplete: (result: { gameType: string; score: number; maxScore: number }) => void
}

export default function ProgramExercises({ student, onComplete }: ProgramExercisesProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [userAnswer, setUserAnswer] = useState("")
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [gameComplete, setGameComplete] = useState(false)
  const [questions, setQuestions] = useState<any[]>([])

  const translations = {
    fr: {
      title: "Exercices du Programme",
      question: "Question",
      of: "sur",
      score: "Score",
      correct: "Correct !",
      incorrect: "Incorrect !",
      next: "Suivant",
      finish: "Terminer",
      gameComplete: "Exercices terminés !",
      finalScore: "Score final",
      playAgain: "Recommencer",
      wellDone: "Bien joué !",
      submit: "Valider",
      yourAnswer: "Ta réponse",
    },
    ar: {
      title: "تمارين المنهج",
      question: "السؤال",
      of: "من",
      score: "النتيجة",
      correct: "صحيح!",
      incorrect: "خطأ!",
      next: "التالي",
      finish: "إنهاء",
      gameComplete: "انتهت التمارين!",
      finalScore: "النتيجة النهائية",
      playAgain: "ابدأ من جديد",
      wellDone: "أحسنت!",
      submit: "إرسال",
      yourAnswer: "إجابتك",
    },
  }

  const t = translations[student.language]

  const programExercises = {
    "1": {
      fr: [
        {
          type: "multiple",
          question: "Combien de pattes a un chat ? 🐱",
          options: ["2", "4", "6", "8"],
          correct: "4",
          animals: ["🐱", "🐶", "🦊"],
        },
        {
          type: "multiple",
          question: "Quel animal fait 'Miaou' ?",
          options: ["🐶 Chien", "🐱 Chat", "🐮 Vache", "🐸 Grenouille"],
          correct: "🐱 Chat",
          animals: ["🐱"],
        },
        {
          type: "input",
          question: "Compte les oiseaux : 🐦🐦🐦",
          answer: 3,
          animals: ["🐦", "🐦", "🐦"],
        },
        {
          type: "multiple",
          question: "Combien d'yeux a un lapin ? 🐰",
          options: ["1", "2", "3", "4"],
          correct: "2",
          animals: ["🐰", "🐰"],
        },
        {
          type: "input",
          question: "Compte les poissons : 🐠🐠🐠🐠🐠",
          answer: 5,
          animals: ["🐠", "🐠", "🐠", "🐠", "🐠"],
        },
        {
          type: "multiple",
          question: "Quel animal vit dans l'eau ?",
          options: ["🐘 Éléphant", "🐠 Poisson", "🐅 Tigre", "🦅 Aigle"],
          correct: "🐠 Poisson",
          animals: ["🐠"],
        },
        {
          type: "input",
          question: "Combien de papillons ? 🦋🦋",
          answer: 2,
          animals: ["🦋", "🦋"],
        },
        {
          type: "multiple",
          question: "Combien de pattes a une araignée ? 🕷️",
          options: ["4", "6", "8", "10"],
          correct: "8",
          animals: ["🕷️"],
        },
      ],
      ar: [
        {
          type: "multiple",
          question: "كم رجل للقطة؟ 🐱",
          options: ["2", "4", "6", "8"],
          correct: "4",
          animals: ["🐱", "🐶", "🦊"],
        },
        {
          type: "multiple",
          question: "أي حيوان يقول 'مياو'؟",
          options: ["🐶 كلب", "🐱 قطة", "🐮 بقرة", "🐸 ضفدع"],
          correct: "🐱 قطة",
          animals: ["🐱"],
        },
        {
          type: "input",
          question: "عد الطيور: 🐦🐦🐦",
          answer: 3,
          animals: ["🐦", "🐦", "🐦"],
        },
        {
          type: "multiple",
          question: "كم عين للأرنب؟ 🐰",
          options: ["1", "2", "3", "4"],
          correct: "2",
          animals: ["🐰", "🐰"],
        },
        {
          type: "input",
          question: "عد الأسماك: 🐠🐠🐠🐠🐠",
          answer: 5,
          animals: ["🐠", "🐠", "🐠", "🐠", "🐠"],
        },
      ],
    },
    "2": {
      fr: [
        {
          type: "input",
          question: "Un fermier a 7 poules 🐔 et 3 coqs 🐓. Combien d'oiseaux au total ?",
          answer: 10,
          animals: ["🐔", "🐔", "🐔", "🐔", "🐔", "🐔", "🐔", "🐓", "🐓", "🐓"],
        },
        {
          type: "multiple",
          question: "Combien de pattes ont 2 chiens ? 🐶🐶",
          options: ["6", "8", "10", "12"],
          correct: "8",
          animals: ["🐶", "🐶"],
        },
        {
          type: "input",
          question: "Dans la ferme, il y a 5 vaches 🐮. 2 partent au pré. Combien restent ?",
          answer: 3,
          animals: ["🐮", "🐮", "🐮", "🐮", "🐮"],
        },
        {
          type: "multiple",
          question: "Quel animal donne du lait ?",
          options: ["🐷 Cochon", "🐮 Vache", "🐔 Poule", "🐑 Mouton"],
          correct: "🐮 Vache",
          animals: ["🐮"],
        },
        {
          type: "input",
          question: "3 chats 🐱 + 4 chats 🐱 = ?",
          answer: 7,
          animals: ["🐱", "🐱", "🐱", "🐱", "🐱", "🐱", "🐱"],
        },
      ],
      ar: [
        {
          type: "input",
          question: "لدى المزارع 7 دجاجات 🐔 و 3 ديوك 🐓. كم طائر في المجموع؟",
          answer: 10,
          animals: ["🐔", "🐔", "🐔", "🐔", "🐔", "🐔", "🐔", "🐓", "🐓", "🐓"],
        },
        {
          type: "multiple",
          question: "كم رجل لكلبين؟ 🐶🐶",
          options: ["6", "8", "10", "12"],
          correct: "8",
          animals: ["🐶", "🐶"],
        },
        {
          type: "input",
          question: "في المزرعة 5 بقرات 🐮. ذهبت 2 للمرعى. كم بقيت؟",
          answer: 3,
          animals: ["🐮", "🐮", "🐮", "🐮", "🐮"],
        },
      ],
    },
    "3": {
      fr: [
        {
          type: "input",
          question: "Calcule: 15 + 23 = ?",
          answer: 38,
        },
        {
          type: "input",
          question: "Calcule: 45 - 18 = ?",
          answer: 27,
        },
        {
          type: "multiple",
          question: "Quelle est la forme qui a 4 côtés égaux ?",
          options: ["Triangle", "Carré", "Cercle", "Rectangle"],
          correct: "Carré",
        },
        {
          type: "input",
          question: "Combien de minutes dans une heure ?",
          answer: 60,
        },
        {
          type: "input",
          question: "7 × 4 = ?",
          answer: 28,
        },
      ],
      ar: [
        {
          type: "input",
          question: "احسب: 15 + 23 = ؟",
          answer: 38,
        },
        {
          type: "input",
          question: "احسب: 45 - 18 = ؟",
          answer: 27,
        },
        {
          type: "multiple",
          question: "ما هو الشكل الذي له 4 أضلاع متساوية؟",
          options: ["مثلث", "مربع", "دائرة", "مستطيل"],
          correct: "مربع",
        },
      ],
    },
    "4": {
      fr: [
        {
          type: "input",
          question: "Calcule: 156 + 247 = ?",
          answer: 403,
        },
        {
          type: "input",
          question: "Calcule: 12 × 15 = ?",
          answer: 180,
        },
        {
          type: "multiple",
          question: "Combien de centimètres dans 2 mètres ?",
          options: ["20", "200", "2000", "20000"],
          correct: "200",
        },
        {
          type: "input",
          question: "Quelle fraction représente la moitié ? (format: 1/2)",
          answer: "1/2",
          type_answer: "text",
        },
        {
          type: "input",
          question: "144 ÷ 12 = ?",
          answer: 12,
        },
      ],
      ar: [
        {
          type: "input",
          question: "احسب: 156 + 247 = ؟",
          answer: 403,
        },
        {
          type: "input",
          question: "احسب: 12 × 15 = ؟",
          answer: 180,
        },
        {
          type: "multiple",
          question: "كم سنتيمتر في مترين؟",
          options: ["20", "200", "2000", "20000"],
          correct: "200",
        },
      ],
    },
    "5": {
      fr: [
        {
          type: "input",
          question: "Calcule: 2.5 + 3.7 = ?",
          answer: 6.2,
        },
        {
          type: "input",
          question: "Calcule l'aire d'un rectangle de 8 cm × 5 cm",
          answer: 40,
        },
        {
          type: "multiple",
          question: "Combien de grammes dans 2.5 kg ?",
          options: ["250", "2500", "25000", "250000"],
          correct: "2500",
        },
        {
          type: "input",
          question: "Simplifie la fraction 6/8 (format: 3/4)",
          answer: "3/4",
          type_answer: "text",
        },
        {
          type: "input",
          question: "Calcule: 15% de 200 = ?",
          answer: 30,
        },
      ],
      ar: [
        {
          type: "input",
          question: "احسب: 2.5 + 3.7 = ؟",
          answer: 6.2,
        },
        {
          type: "input",
          question: "احسب مساحة مستطيل 8 سم × 5 سم",
          answer: 40,
        },
        {
          type: "multiple",
          question: "كم غرام في 2.5 كيلوغرام؟",
          options: ["250", "2500", "25000", "250000"],
          correct: "2500",
        },
      ],
    },
    "6": {
      fr: [
        {
          type: "input",
          question: "Calcule: 3/4 + 1/4 = ? (format: 1/1 ou nombre entier)",
          answer: "1",
          type_answer: "text",
        },
        {
          type: "input",
          question: "Calcule le périmètre d'un carré de côté 7 cm",
          answer: 28,
        },
        {
          type: "multiple",
          question: "Quelle heure est-il si l'aiguille des heures pointe sur 3 et celle des minutes sur 6 ?",
          options: ["3:30", "3:06", "6:03", "6:30"],
          correct: "3:30",
        },
        {
          type: "input",
          question: "Calcule: 25% de 80 = ?",
          answer: 20,
        },
        {
          type: "input",
          question: "Résous: 3x + 5 = 14, x = ?",
          answer: 3,
        },
      ],
      ar: [
        {
          type: "input",
          question: "احسب: 3/4 + 1/4 = ؟",
          answer: "1",
          type_answer: "text",
        },
        {
          type: "input",
          question: "احسب محيط مربع ضلعه 7 سم",
          answer: 28,
        },
        {
          type: "multiple",
          question: "كم الساعة إذا كان عقرب الساعات على 3 وعقرب الدقائق على 6؟",
          options: ["3:30", "3:06", "6:03", "6:30"],
          correct: "3:30",
        },
      ],
    },
  }

  const generateQuestions = () => {
    const gradeExercises = programExercises[student.grade as keyof typeof programExercises]
    if (gradeExercises && gradeExercises[student.language]) {
      const exercises = gradeExercises[student.language]
      setQuestions(exercises.slice(0, 8)) // Limiter à 8 questions
    }
  }

  useEffect(() => {
    generateQuestions()
  }, [student.grade, student.language])

  const handleSubmit = () => {
    const currentQ = questions[currentQuestion]
    setShowResult(true)

    let isCorrect = false
    if (currentQ.type === "input") {
      if (currentQ.type_answer === "text") {
        isCorrect = userAnswer.toLowerCase().trim() === currentQ.answer.toString().toLowerCase()
      } else {
        isCorrect = Number.parseFloat(userAnswer) === currentQ.answer
      }
    }

    if (isCorrect) {
      setScore(score + 1)
    }
  }

  const handleMultipleChoice = (answer: string) => {
    setSelectedAnswer(answer)
    setShowResult(true)

    if (answer === questions[currentQuestion].correct) {
      setScore(score + 1)
    }
  }

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setUserAnswer("")
      setSelectedAnswer(null)
      setShowResult(false)
    } else {
      setGameComplete(true)
      onComplete({
        gameType: "Exercices du Programme",
        score,
        maxScore: questions.length,
      })
    }
  }

  const resetGame = () => {
    setCurrentQuestion(0)
    setScore(0)
    setUserAnswer("")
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
          <div className="text-6xl animate-bounce">{score >= 6 ? "🏆" : score >= 4 ? "🥈" : "🥉"}</div>

          <div>
            <p className="text-lg text-purple-700 mb-2">{t.finalScore}</p>
            <p className="text-3xl font-bold text-purple-900">
              {score} / {questions.length}
            </p>
            <Progress value={(score / questions.length) * 100} className="mt-4" />
          </div>

          {/* Animaux d'encouragement pour les petits niveaux */}
          <div className="flex justify-center space-x-4">
            {Number.parseInt(student.grade) <= 2 ? (
              <>
                <span className="text-4xl animate-pulse">🐱</span>
                <span className="text-4xl animate-bounce">🐶</span>
                <span className="text-4xl animate-pulse">🦊</span>
                <span className="text-4xl animate-bounce">🐰</span>
              </>
            ) : (
              <>
                <span className="text-4xl animate-pulse">📚</span>
                <span className="text-4xl animate-bounce">✨</span>
                <span className="text-4xl animate-pulse">🎯</span>
              </>
            )}
          </div>

          <p className="text-purple-600">{score >= 6 ? t.wellDone : "Continue à t'entraîner !"}</p>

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
      <Card className="bg-gradient-to-r from-green-500 to-blue-600 text-white">
        <CardContent className="p-6">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold mb-2 flex items-center">
                <BookOpen className="w-8 h-8 mr-3" />
                {t.title} - Niveau {student.grade}
              </h2>
              <p className="text-green-100">
                {t.question} {currentQuestion + 1} {t.of} {questions.length}
              </p>
            </div>
            <div className="text-right">
              <p className="text-green-100">{t.score}</p>
              <p className="text-2xl font-bold">{score}</p>
            </div>
          </div>
          <Progress value={((currentQuestion + 1) / questions.length) * 100} className="mt-4 bg-green-400" />
        </CardContent>
      </Card>

      {/* Question */}
      <Card>
        <CardHeader>
          <CardTitle className="text-center text-purple-900">{currentQ.question}</CardTitle>
        </CardHeader>
        <CardContent className="text-center space-y-6">
          {/* Animals Display for young grades */}
          {currentQ.animals && Number.parseInt(student.grade) <= 2 && (
            <div className="bg-yellow-50 p-6 rounded-lg">
              <div className="flex flex-wrap justify-center gap-2">
                {currentQ.animals.map((animal: string, index: number) => (
                  <span key={index} className="text-4xl animate-pulse">
                    {animal}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Multiple Choice Questions */}
          {currentQ.type === "multiple" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentQ.options.map((option: string) => (
                <Button
                  key={option}
                  variant={selectedAnswer === option ? "default" : "outline"}
                  size="lg"
                  onClick={() => !showResult && handleMultipleChoice(option)}
                  disabled={showResult}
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
                  {option}
                </Button>
              ))}
            </div>
          )}

          {/* Input Questions */}
          {currentQ.type === "input" && (
            <div className="max-w-xs mx-auto space-y-4">
              <label className="block text-purple-700 mb-2">{t.yourAnswer}</label>
              <Input
                type={currentQ.type_answer === "text" ? "text" : "number"}
                step={currentQ.type_answer === "text" ? undefined : "0.1"}
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                disabled={showResult}
                className="text-center text-2xl h-16 border-purple-200 focus:border-purple-500"
                placeholder="?"
              />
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
            </div>
          )}

          {/* Result */}
          {showResult && (
            <div className="space-y-4">
              <Badge
                className={`text-lg p-2 ${
                  (currentQ.type === "multiple" && selectedAnswer === currentQ.correct) ||
                  (
                    currentQ.type === "input" &&
                      (currentQ.type_answer === "text"
                        ? userAnswer.toLowerCase().trim() === currentQ.answer.toString().toLowerCase()
                        : Number.parseFloat(userAnswer) === currentQ.answer)
                  )
                    ? "bg-green-100 text-green-800"
                    : "bg-red-100 text-red-800"
                }`}
              >
                {(currentQ.type === "multiple" && selectedAnswer === currentQ.correct) ||
                (currentQ.type === "input" &&
                  (currentQ.type_answer === "text"
                    ? userAnswer.toLowerCase().trim() === currentQ.answer.toString().toLowerCase()
                    : Number.parseFloat(userAnswer) === currentQ.answer)) ? (
                  <>
                    <Star className="w-4 h-4 mr-2" />
                    {t.correct}
                  </>
                ) : (
                  <>
                    {t.incorrect} - Réponse: {currentQ.correct || currentQ.answer}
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
