"use client"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Star, Trophy, BookOpen, RefreshCw, Camera, CameraOff } from "lucide-react"
import studentDB from "../database.js"

interface Student {
  id: string
  firstName: string
  lastName: string
  grade: string
  language: "fr" | "ar"
}

interface UnitExercisesProps {
  student: Student
  unitId: string
  onComplete: (result: { gameType: string; score: number; maxScore: number }) => void
}

export default function UnitExercises({ student, unitId, onComplete }: UnitExercisesProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [userAnswer, setUserAnswer] = useState("")
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [gameComplete, setGameComplete] = useState(false)
  const [questions, setQuestions] = useState<any[]>([])
  const [cameraActive, setCameraActive] = useState(false)
  const [stream, setStream] = useState<MediaStream | null>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  // Fonction pour activer la caméra
  const activateCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ 
        video: true, 
        audio: false 
      })
      setStream(mediaStream)
      setCameraActive(true)
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream
      }
      console.log("Caméra activée pour surveillance")
    } catch (error) {
      console.error("Erreur lors de l'activation de la caméra:", error)
      // Continuer même si la caméra ne peut pas être activée
    }
  }

  // La caméra ne peut plus être désactivée - fonction vide pour maintenir la compatibilité
  const deactivateCamera = () => {
    // Caméra forcée à rester active - ne peut pas être fermée
    console.log("Tentative de désactivation de la caméra bloquée - caméra obligatoire")
  }

  // Activer la caméra au démarrage de l'exercice - OBLIGATOIRE
  useEffect(() => {
    activateCamera()
    
    // La caméra reste active pendant toute la durée de l'exercice
    // Pas de nettoyage pour empêcher la fermeture
  }, [])

  const translations = {
    fr: {
      title: "Exercices",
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
      title: "تمارين",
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

  // Base de données complète des exercices
  const exercisesByUnit = {
    "1": {
      unit1: {
        fr: [
          {
            type: "multiple",
            question: "Combien de chats vois-tu ? 🐱🐱🐱",
            options: ["2", "3", "4", "5"],
            correct: "3",
            animals: ["🐱", "🐱", "🐱"],
          },
          {
            type: "input",
            question: "Compte les oiseaux : 🐦🐦🐦🐦🐦",
            answer: 5,
            animals: ["🐦", "🐦", "🐦", "🐦", "🐦"],
          },
          {
            type: "multiple",
            question: "Quel nombre vient après 7 ?",
            options: ["6", "8", "9", "10"],
            correct: "8",
          },
          {
            type: "input",
            question: "Combien de pattes ont 2 chiens ? 🐶🐶",
            answer: 8,
            animals: ["🐶", "🐶"],
          },
          {
            type: "multiple",
            question: "Combien de poissons ? 🐠🐠🐠🐠",
            options: ["3", "4", "5", "6"],
            correct: "4",
            animals: ["🐠", "🐠", "🐠", "🐠"],
          },
          {
            type: "input",
            question: "Compte les papillons : 🦋🦋🦋🦋🦋🦋",
            answer: 6,
            animals: ["🦋", "🦋", "🦋", "🦋", "🦋", "🦋"],
          },
          {
            type: "multiple",
            question: "Quel est le plus petit nombre ?",
            options: ["5", "2", "8", "3"],
            correct: "2",
          },
          {
            type: "input",
            question: "Combien d'abeilles ? 🐝🐝🐝🐝🐝🐝🐝",
            answer: 7,
            animals: ["🐝", "🐝", "🐝", "🐝", "🐝", "🐝", "🐝"],
          },
          {
            type: "multiple",
            question: "Combien de lapins ? 🐰🐰",
            options: ["1", "2", "3", "4"],
            correct: "2",
            animals: ["🐰", "🐰"],
          },
          {
            type: "input",
            question: "Quel nombre vient avant 10 ?",
            answer: 9,
          },
        ],
        ar: [
          {
            type: "multiple",
            question: "كم قطة تراها؟ 🐱🐱🐱",
            options: ["2", "3", "4", "5"],
            correct: "3",
            animals: ["🐱", "🐱", "🐱"],
          },
          {
            type: "input",
            question: "عد الطيور: 🐦🐦🐦🐦🐦",
            answer: 5,
            animals: ["🐦", "🐦", "🐦", "🐦", "🐦"],
          },
          {
            type: "multiple",
            question: "أي رقم يأتي بعد 7؟",
            options: ["6", "8", "9", "10"],
            correct: "8",
          },
          {
            type: "input",
            question: "كم رجل لكلبين؟ 🐶🐶",
            answer: 8,
            animals: ["🐶", "🐶"],
          },
          {
            type: "multiple",
            question: "كم سمكة؟ 🐠🐠🐠🐠",
            options: ["3", "4", "5", "6"],
            correct: "4",
            animals: ["🐠", "🐠", "🐠", "🐠"],
          },
          {
            type: "input",
            question: "عد الفراشات: 🦋🦋🦋🦋🦋🦋",
            answer: 6,
            animals: ["🦋", "🦋", "🦋", "🦋", "🦋", "🦋"],
          },
          {
            type: "multiple",
            question: "ما هو أصغر رقم؟",
            options: ["5", "2", "8", "3"],
            correct: "2",
          },
          {
            type: "input",
            question: "كم نحلة؟ 🐝🐝🐝🐝🐝🐝🐝",
            answer: 7,
            animals: ["🐝", "🐝", "🐝", "🐝", "🐝", "🐝", "🐝"],
          },
          {
            type: "multiple",
            question: "كم أرنب؟ 🐰🐰",
            options: ["1", "2", "3", "4"],
            correct: "2",
            animals: ["🐰", "🐰"],
          },
          {
            type: "input",
            question: "أي رقم يأتي قبل 10؟",
            answer: 9,
          },
        ],
      },
      unit2: {
        fr: [
          {
            type: "input",
            question: "2 chats + 3 chats = ? 🐱🐱 + 🐱🐱🐱",
            answer: 5,
            animals: ["🐱", "🐱", "🐱", "🐱", "🐱"],
          },
          {
            type: "multiple",
            question: "5 - 2 = ?",
            options: ["2", "3", "4", "7"],
            correct: "3",
          },
          {
            type: "input",
            question: "4 oiseaux + 2 oiseaux = ? 🐦🐦🐦🐦 + 🐦🐦",
            answer: 6,
            animals: ["🐦", "🐦", "🐦", "🐦", "🐦", "🐦"],
          },
          {
            type: "multiple",
            question: "7 - 3 = ?",
            options: ["3", "4", "5", "10"],
            correct: "4",
          },
          {
            type: "input",
            question: "1 + 1 = ?",
            answer: 2,
          },
          {
            type: "multiple",
            question: "6 - 4 = ?",
            options: ["1", "2", "3", "10"],
            correct: "2",
          },
          {
            type: "input",
            question: "3 + 4 = ?",
            answer: 7,
          },
          {
            type: "multiple",
            question: "8 - 5 = ?",
            options: ["2", "3", "4", "13"],
            correct: "3",
          },
          {
            type: "input",
            question: "2 + 6 = ?",
            answer: 8,
          },
          {
            type: "multiple",
            question: "9 - 4 = ?",
            options: ["4", "5", "6", "13"],
            correct: "5",
          },
        ],
        ar: [
          {
            type: "input",
            question: "2 قطة + 3 قطط = ؟ 🐱🐱 + 🐱🐱🐱",
            answer: 5,
            animals: ["🐱", "🐱", "🐱", "🐱", "🐱"],
          },
          {
            type: "multiple",
            question: "5 - 2 = ؟",
            options: ["2", "3", "4", "7"],
            correct: "3",
          },
          {
            type: "input",
            question: "4 طيور + 2 طيور = ؟ 🐦🐦🐦🐦 + 🐦🐦",
            answer: 6,
            animals: ["🐦", "🐦", "🐦", "🐦", "🐦", "🐦"],
          },
          {
            type: "multiple",
            question: "7 - 3 = ؟",
            options: ["3", "4", "5", "10"],
            correct: "4",
          },
          {
            type: "input",
            question: "1 + 1 = ؟",
            answer: 2,
          },
          {
            type: "multiple",
            question: "6 - 4 = ؟",
            options: ["1", "2", "3", "10"],
            correct: "2",
          },
          {
            type: "input",
            question: "3 + 4 = ؟",
            answer: 7,
          },
          {
            type: "multiple",
            question: "8 - 5 = ؟",
            options: ["2", "3", "4", "13"],
            correct: "3",
          },
          {
            type: "input",
            question: "2 + 6 = ؟",
            answer: 8,
          },
          {
            type: "multiple",
            question: "9 - 4 = ؟",
            options: ["4", "5", "6", "13"],
            correct: "5",
          },
        ],
      },
      unit3: {
        fr: [
          {
            type: "multiple",
            question: "Quelle forme a 3 côtés ?",
            options: ["Carré", "Triangle", "Cercle", "Rectangle"],
            correct: "Triangle",
          },
          {
            type: "multiple",
            question: "Combien de côtés a un carré ?",
            options: ["2", "3", "4", "5"],
            correct: "4",
          },
          {
            type: "multiple",
            question: "Quelle forme est ronde ?",
            options: ["Triangle", "Carré", "Cercle", "Rectangle"],
            correct: "Cercle",
          },
          {
            type: "multiple",
            question: "Un rectangle a combien de côtés ?",
            options: ["2", "3", "4", "5"],
            correct: "4",
          },
          {
            type: "multiple",
            question: "Quelle forme n'a pas de côtés ?",
            options: ["Triangle", "Carré", "Cercle", "Rectangle"],
            correct: "Cercle",
          },
          {
            type: "multiple",
            question: "Combien de coins a un triangle ?",
            options: ["2", "3", "4", "5"],
            correct: "3",
          },
          {
            type: "multiple",
            question: "Un carré a tous ses côtés...",
            options: ["Différents", "Égaux", "Longs", "Courts"],
            correct: "Égaux",
          },
          {
            type: "multiple",
            question: "Quelle forme a 4 côtés égaux ?",
            options: ["Triangle", "Carré", "Cercle", "Rectangle"],
            correct: "Carré",
          },
          {
            type: "multiple",
            question: "Combien de coins a un cercle ?",
            options: ["0", "1", "2", "3"],
            correct: "0",
          },
          {
            type: "multiple",
            question: "Un rectangle a combien de coins ?",
            options: ["2", "3", "4", "5"],
            correct: "4",
          },
        ],
        ar: [
          {
            type: "multiple",
            question: "أي شكل له 3 أضلاع؟",
            options: ["مربع", "مثلث", "دائرة", "مستطيل"],
            correct: "مثلث",
          },
          {
            type: "multiple",
            question: "كم ضلع للمربع؟",
            options: ["2", "3", "4", "5"],
            correct: "4",
          },
          {
            type: "multiple",
            question: "أي شكل مستدير؟",
            options: ["مثلث", "مربع", "دائرة", "مستطيل"],
            correct: "دائرة",
          },
          {
            type: "multiple",
            question: "المستطيل له كم ضلع؟",
            options: ["2", "3", "4", "5"],
            correct: "4",
          },
          {
            type: "multiple",
            question: "أي شكل ليس له أضلاع؟",
            options: ["مثلث", "مربع", "دائرة", "مستطيل"],
            correct: "دائرة",
          },
          {
            type: "multiple",
            question: "كم زاوية للمثلث؟",
            options: ["2", "3", "4", "5"],
            correct: "3",
          },
          {
            type: "multiple",
            question: "المربع له جميع أضلاعه...",
            options: ["مختلفة", "متساوية", "طويلة", "قصيرة"],
            correct: "متساوية",
          },
          {
            type: "multiple",
            question: "أي شكل له 4 أضلاع متساوية؟",
            options: ["مثلث", "مربع", "دائرة", "مستطيل"],
            correct: "مربع",
          },
          {
            type: "multiple",
            question: "كم زاوية للدائرة؟",
            options: ["0", "1", "2", "3"],
            correct: "0",
          },
          {
            type: "multiple",
            question: "المستطيل له كم زاوية؟",
            options: ["2", "3", "4", "5"],
            correct: "4",
          },
        ],
      },
      unit4: {
        fr: [
          {
            type: "multiple",
            question: "Quel animal est le plus grand ? 🐘🐭",
            options: ["Éléphant", "Souris", "Égaux", "Ne sais pas"],
            correct: "Éléphant",
            animals: ["🐘", "🐭"],
          },
          {
            type: "multiple",
            question: "Quelle ligne est la plus longue ?",
            options: ["____", "________", "____", "____"],
            correct: "________",
          },
          {
            type: "multiple",
            question: "Quel animal est le plus petit ? 🦒🐰",
            options: ["Girafe", "Lapin", "Égaux", "Ne sais pas"],
            correct: "Lapin",
            animals: ["🦒", "🐰"],
          },
          {
            type: "multiple",
            question: "Combien de pattes a un chat ? 🐱",
            options: ["2", "4", "6", "8"],
            correct: "4",
            animals: ["🐱"],
          },
          {
            type: "multiple",
            question: "Quel objet est le plus lourd ?",
            options: ["Plume", "Pierre", "Feuille", "Bulle"],
            correct: "Pierre",
          },
          {
            type: "multiple",
            question: "Combien d'yeux a un chien ? 🐶",
            options: ["1", "2", "3", "4"],
            correct: "2",
            animals: ["🐶"],
          },
          {
            type: "multiple",
            question: "Quel récipient contient le plus d'eau ?",
            options: ["Verre", "Seau", "Cuillère", "Bouchon"],
            correct: "Seau",
          },
          {
            type: "multiple",
            question: "Combien d'oreilles a un lapin ? 🐰",
            options: ["1", "2", "3", "4"],
            correct: "2",
            animals: ["🐰"],
          },
          {
            type: "multiple",
            question: "Quelle tour est la plus haute ?",
            options: ["▌", "█", "▌", "▌"],
            correct: "█",
          },
          {
            type: "multiple",
            question: "Quel animal a une queue ? 🐱🐸",
            options: ["Chat", "Grenouille", "Les deux", "Aucun"],
            correct: "Chat",
            animals: ["🐱", "🐸"],
          },
        ],
        ar: [
          {
            type: "multiple",
            question: "أي حيوان أكبر؟ 🐘🐭",
            options: ["فيل", "فأر", "متساويان", "لا أعرف"],
            correct: "فيل",
            animals: ["🐘", "🐭"],
          },
          {
            type: "multiple",
            question: "أي خط أطول؟",
            options: ["____", "________", "____", "____"],
            correct: "________",
          },
          {
            type: "multiple",
            question: "أي حيوان أصغر؟ 🦒🐰",
            options: ["زرافة", "أرنب", "متساويان", "لا أعرف"],
            correct: "أرنب",
            animals: ["🦒", "🐰"],
          },
          {
            type: "multiple",
            question: "كم رجل للقطة؟ 🐱",
            options: ["2", "4", "6", "8"],
            correct: "4",
            animals: ["🐱"],
          },
          {
            type: "multiple",
            question: "أي شيء أثقل؟",
            options: ["ريشة", "حجر", "ورقة", "فقاعة"],
            correct: "حجر",
          },
          {
            type: "multiple",
            question: "كم عين للكلب؟ 🐶",
            options: ["1", "2", "3", "4"],
            correct: "2",
            animals: ["🐶"],
          },
          {
            type: "multiple",
            question: "أي إناء يحتوي على ماء أكثر؟",
            options: ["كوب", "دلو", "ملعقة", "غطاء"],
            correct: "دلو",
          },
          {
            type: "multiple",
            question: "كم أذن للأرنب؟ 🐰",
            options: ["1", "2", "3", "4"],
            correct: "2",
            animals: ["🐰"],
          },
          {
            type: "multiple",
            question: "أي برج أعلى؟",
            options: ["▌", "█", "▌", "▌"],
            correct: "█",
          },
          {
            type: "multiple",
            question: "أي حيوان له ذيل؟ 🐱🐸",
            options: ["قطة", "ضفدع", "الاثنان", "لا أحد"],
            correct: "قطة",
            animals: ["🐱", "🐸"],
          },
        ],
      },
    },
    "2": {
      unit1: {
        fr: [
          {
            type: "input",
            question: "Écris le nombre : soixante-quinze",
            answer: 75,
          },
          {
            type: "multiple",
            question: "Quel est le plus grand nombre ?",
            options: ["45", "54", "34", "43"],
            correct: "54",
          },
          {
            type: "input",
            question: "25 + 30 = ?",
            answer: 55,
          },
          {
            type: "multiple",
            question: "Combien de dizaines dans 80 ?",
            options: ["6", "7", "8", "9"],
            correct: "8",
          },
          {
            type: "input",
            question: "67 - 25 = ?",
            answer: 42,
          },
          {
            type: "multiple",
            question: "Quel nombre est entre 40 et 50 ?",
            options: ["39", "45", "51", "35"],
            correct: "45",
          },
          {
            type: "input",
            question: "Décompose 73 : 70 + ?",
            answer: 3,
          },
          {
            type: "multiple",
            question: "Range du plus petit au plus grand : 23, 32, 12",
            options: ["23,32,12", "12,23,32", "32,23,12", "12,32,23"],
            correct: "12,23,32",
          },
          {
            type: "input",
            question: "48 + 27 = ?",
            answer: 75,
          },
          {
            type: "multiple",
            question: "Combien d'unités dans 94 ?",
            options: ["9", "4", "94", "49"],
            correct: "4",
          },
        ],
        ar: [
          {
            type: "input",
            question: "اكتب الرقم: خمسة وسبعون",
            answer: 75,
          },
          {
            type: "multiple",
            question: "ما هو أكبر رقم؟",
            options: ["45", "54", "34", "43"],
            correct: "54",
          },
          {
            type: "input",
            question: "25 + 30 = ؟",
            answer: 55,
          },
          {
            type: "multiple",
            question: "كم عشرة في 80؟",
            options: ["6", "7", "8", "9"],
            correct: "8",
          },
          {
            type: "input",
            question: "67 - 25 = ؟",
            answer: 42,
          },
          {
            type: "multiple",
            question: "أي رقم بين 40 و 50؟",
            options: ["39", "45", "51", "35"],
            correct: "45",
          },
          {
            type: "input",
            question: "فكك 73: 70 + ؟",
            answer: 3,
          },
          {
            type: "multiple",
            question: "رتب من الأصغر للأكبر: 23, 32, 12",
            options: ["23,32,12", "12,23,32", "32,23,12", "12,32,23"],
            correct: "12,23,32",
          },
          {
            type: "input",
            question: "48 + 27 = ؟",
            answer: 75,
          },
          {
            type: "multiple",
            question: "كم وحدة في 94؟",
            options: ["9", "4", "94", "49"],
            correct: "4",
          },
        ],
      },
      unit2: {
        fr: [
          {
            type: "input",
            question: "34 + 28 = ?",
            answer: 62,
          },
          {
            type: "input",
            question: "56 - 19 = ?",
            answer: 37,
          },
          {
            type: "multiple",
            question: "Pour calculer 47 + 25, je peux faire :",
            options: ["40 + 20 + 7 + 5", "47 + 20 + 5", "50 + 25 - 3", "Toutes ces réponses"],
            correct: "Toutes ces réponses",
          },
          {
            type: "input",
            question: "73 + 18 = ?",
            answer: 91,
          },
          {
            type: "input",
            question: "85 - 37 = ?",
            answer: 48,
          },
          {
            type: "multiple",
            question: "Quelle soustraction est correcte ?",
            options: ["64 - 28 = 36", "64 - 28 = 46", "64 - 28 = 26", "64 - 28 = 42"],
            correct: "64 - 28 = 36",
          },
          {
            type: "input",
            question: "29 + 35 = ?",
            answer: 64,
          },
          {
            type: "input",
            question: "92 - 46 = ?",
            answer: 46,
          },
          {
            type: "multiple",
            question: "Pour vérifier 58 - 29 = 29, je calcule :",
            options: ["29 + 29", "58 - 29", "58 + 29", "29 - 58"],
            correct: "29 + 29",
          },
          {
            type: "input",
            question: "66 + 17 = ?",
            answer: 83,
          },
        ],
        ar: [
          {
            type: "input",
            question: "34 + 28 = ؟",
            answer: 62,
          },
          {
            type: "input",
            question: "56 - 19 = ؟",
            answer: 37,
          },
          {
            type: "multiple",
            question: "لحساب 47 + 25، يمكنني أن أفعل:",
            options: ["40 + 20 + 7 + 5", "47 + 20 + 5", "50 + 25 - 3", "كل هذه الإجابات"],
            correct: "كل هذه الإجابات",
          },
          {
            type: "input",
            question: "73 + 18 = ؟",
            answer: 91,
          },
          {
            type: "input",
            question: "85 - 37 = ؟",
            answer: 48,
          },
          {
            type: "multiple",
            question: "أي طرح صحيح؟",
            options: ["64 - 28 = 36", "64 - 28 = 46", "64 - 28 = 26", "64 - 28 = 42"],
            correct: "64 - 28 = 36",
          },
          {
            type: "input",
            question: "29 + 35 = ؟",
            answer: 64,
          },
          {
            type: "input",
            question: "92 - 46 = ؟",
            answer: 46,
          },
          {
            type: "multiple",
            question: "للتحقق من 58 - 29 = 29، أحسب:",
            options: ["29 + 29", "58 - 29", "58 + 29", "29 - 58"],
            correct: "29 + 29",
          },
          {
            type: "input",
            question: "66 + 17 = ؟",
            answer: 83,
          },
        ],
      },
      unit3: {
        fr: [
          {
            type: "multiple",
            question: "Une ligne droite :",
            options: ["Ne tourne jamais", "Tourne parfois", "Tourne toujours", "N'existe pas"],
            correct: "Ne tourne jamais",
          },
          {
            type: "multiple",
            question: "Combien de côtés a un pentagone ?",
            options: ["4", "5", "6", "7"],
            correct: "5",
          },
          {
            type: "multiple",
            question: "Une ligne courbe :",
            options: ["Est toujours droite", "N'est jamais droite", "Change de direction", "N'existe pas"],
            correct: "Change de direction",
          },
          {
            type: "multiple",
            question: "Un hexagone a combien de côtés ?",
            options: ["5", "6", "7", "8"],
            correct: "6",
          },
          {
            type: "multiple",
            question: "Quelle figure a le plus de côtés ?",
            options: ["Triangle", "Carré", "Pentagone", "Hexagone"],
            correct: "Hexagone",
          },
          {
            type: "multiple",
            question: "Un polygone est une figure :",
            options: ["Ronde", "Fermée avec des côtés droits", "Ouverte", "Sans côtés"],
            correct: "Fermée avec des côtés droits",
          },
          {
            type: "multiple",
            question: "Combien d'angles a un triangle ?",
            options: ["2", "3", "4", "5"],
            correct: "3",
          },
          {
            type: "multiple",
            question: "Un carré a tous ses angles :",
            options: ["Différents", "Droits", "Aigus", "Obtus"],
            correct: "Droits",
          },
          {
            type: "multiple",
            question: "Quelle figure n'est pas un polygone ?",
            options: ["Triangle", "Carré", "Cercle", "Rectangle"],
            correct: "Cercle",
          },
          {
            type: "multiple",
            question: "Un rectangle a :",
            options: ["4 côtés égaux", "4 côtés différents", "2 côtés longs et 2 côtés courts", "3 côtés"],
            correct: "2 côtés longs et 2 côtés courts",
          },
        ],
        ar: [
          {
            type: "multiple",
            question: "الخط المستقيم:",
            options: ["لا ينحني أبداً", "ينحني أحياناً", "ينحني دائماً", "غير موجود"],
            correct: "لا ينحني أبداً",
          },
          {
            type: "multiple",
            question: "كم ضلع للخماسي؟",
            options: ["4", "5", "6", "7"],
            correct: "5",
          },
          {
            type: "multiple",
            question: "الخط المنحني:",
            options: ["مستقيم دائماً", "ليس مستقيماً أبداً", "يغير الاتجاه", "غير موجود"],
            correct: "يغير الاتجاه",
          },
          {
            type: "multiple",
            question: "السداسي له كم ضلع؟",
            options: ["5", "6", "7", "8"],
            correct: "6",
          },
          {
            type: "multiple",
            question: "أي شكل له أكثر أضلاع؟",
            options: ["مثلث", "مربع", "خماسي", "سداسي"],
            correct: "سداسي",
          },
          {
            type: "multiple",
            question: "المضلع هو شكل:",
            options: ["دائري", "مغلق بأضلاع مستقيمة", "مفتوح", "بدون أضلاع"],
            correct: "مغلق بأضلاع مستقيمة",
          },
          {
            type: "multiple",
            question: "كم زاوية للمثلث؟",
            options: ["2", "3", "4", "5"],
            correct: "3",
          },
          {
            type: "multiple",
            question: "المربع له جميع زواياه:",
            options: ["مختلفة", "قائمة", "حادة", "منفرجة"],
            correct: "قائمة",
          },
          {
            type: "multiple",
            question: "أي شكل ليس مضلعاً؟",
            options: ["مثلث", "مربع", "دائرة", "مستطيل"],
            correct: "دائرة",
          },
          {
            type: "multiple",
            question: "المستطيل له:",
            options: ["4 أضلاع متساوية", "4 أضلاع مختلفة", "ضلعان طويلان وضلعان قصيران", "3 أضلاع"],
            correct: "ضلعان طويلان وضلعان قصيران",
          },
        ],
      },
      unit4: {
        fr: [
          {
            type: "multiple",
            question: "Combien de minutes dans une heure ?",
            options: ["50", "60", "70", "80"],
            correct: "60",
          },
          {
            type: "multiple",
            question: "Quelle unité pour mesurer la longueur d'un crayon ?",
            options: ["Mètre", "Centimètre", "Kilomètre", "Millimètre"],
            correct: "Centimètre",
          },
          {
            type: "input",
            question: "Combien de centimètres dans 1 mètre ?",
            answer: 100,
          },
          {
            type: "multiple",
            question: "Il est 3 heures. Dans 2 heures, il sera :",
            options: ["4 heures", "5 heures", "6 heures", "1 heure"],
            correct: "5 heures",
          },
          {
            type: "multiple",
            question: "Pour mesurer la longueur de la classe, j'utilise :",
            options: ["Le centimètre", "Le mètre", "Le millimètre", "Le kilomètre"],
            correct: "Le mètre",
          },
          {
            type: "input",
            question: "2 mètres = ? centimètres",
            answer: 200,
          },
          {
            type: "multiple",
            question: "Une demi-heure, c'est :",
            options: ["15 minutes", "30 minutes", "45 minutes", "60 minutes"],
            correct: "30 minutes",
          },
          {
            type: "multiple",
            question: "Pour peser un enfant, on utilise :",
            options: ["Le gramme", "Le kilogramme", "La tonne", "Le litre"],
            correct: "Le kilogramme",
          },
          {
            type: "input",
            question: "1 kilogramme = ? grammes",
            answer: 1000,
          },
          {
            type: "multiple",
            question: "Un quart d'heure, c'est :",
            options: ["10 minutes", "15 minutes", "20 minutes", "25 minutes"],
            correct: "15 minutes",
          },
        ],
        ar: [
          {
            type: "multiple",
            question: "كم دقيقة في الساعة؟",
            options: ["50", "60", "70", "80"],
            correct: "60",
          },
          {
            type: "multiple",
            question: "أي وحدة لقياس طول القلم؟",
            options: ["متر", "سنتيمتر", "كيلومتر", "مليمتر"],
            correct: "سنتيمتر",
          },
          {
            type: "input",
            question: "كم سنتيمتر في المتر الواحد؟",
            answer: 100,
          },
          {
            type: "multiple",
            question: "الساعة 3. بعد ساعتين ستكون:",
            options: ["4", "5", "6", "1"],
            correct: "5",
          },
          {
            type: "multiple",
            question: "لقياس طول الفصل، أستخدم:",
            options: ["السنتيمتر", "المتر", "المليمتر", "الكيلومتر"],
            correct: "المتر",
          },
          {
            type: "input",
            question: "2 متر = ؟ سنتيمتر",
            answer: 200,
          },
          {
            type: "multiple",
            question: "نصف ساعة تعني:",
            options: ["15 دقيقة", "30 دقيقة", "45 دقيقة", "60 دقيقة"],
            correct: "30 دقيقة",
          },
          {
            type: "multiple",
            question: "لوزن طفل، نستخدم:",
            options: ["الغرام", "الكيلوغرام", "الطن", "اللتر"],
            correct: "الكيلوغرام",
          },
          {
            type: "input",
            question: "1 كيلوغرام = ؟ غرام",
            answer: 1000,
          },
          {
            type: "multiple",
            question: "ربع ساعة تعني:",
            options: ["10 دقائق", "15 دقيقة", "20 دقيقة", "25 دقيقة"],
            correct: "15 دقيقة",
          },
        ],
      },
      unit5: {
        fr: [
          {
            type: "input",
            question: "Marie a 15 billes. Elle en donne 7 à son frère. Combien lui reste-t-il ?",
            answer: 8,
          },
          {
            type: "input",
            question: "Dans un panier, il y a 23 pommes et 18 poires. Combien de fruits au total ?",
            answer: 41,
          },
          {
            type: "input",
            question: "Paul avait 50 euros. Il achète un livre à 12 euros. Combien lui reste-t-il ?",
            answer: 38,
          },
          {
            type: "input",
            question: "Une boîte contient 24 chocolats. On en mange 9. Combien en reste-t-il ?",
            answer: 15,
          },
          {
            type: "input",
            question: "Sophie collectionne 16 cartes le lundi et 25 cartes le mardi. Combien en a-t-elle ?",
            answer: 41,
          },
          {
            type: "input",
            question: "Un fermier a 35 poules. Il en vend 18. Combien lui en reste-t-il ?",
            answer: 17,
          },
          {
            type: "input",
            question: "Dans une classe, il y a 14 filles et 12 garçons. Combien d'élèves au total ?",
            answer: 26,
          },
          {
            type: "input",
            question: "Tom a 42 autocollants. Il en colle 15 dans son album. Combien lui en reste-t-il ?",
            answer: 27,
          },
          {
            type: "input",
            question: "Maman achète 28 œufs. Elle en utilise 12 pour faire un gâteau. Combien en reste-t-il ?",
            answer: 16,
          },
          {
            type: "input",
            question: "Il y a 19 oiseaux sur un arbre. 8 s'envolent. Combien en reste-t-il ?",
            answer: 11,
          },
        ],
        ar: [
          {
            type: "input",
            question: "لدى مريم 15 كرة. أعطت 7 لأخيها. كم بقيت معها؟",
            answer: 8,
          },
          {
            type: "input",
            question: "في السلة 23 تفاحة و 18 إجاصة. كم فاكهة في المجموع؟",
            answer: 41,
          },
          {
            type: "input",
            question: "كان مع بول 50 يورو. اشترى كتاباً بـ 12 يورو. كم بقي معه؟",
            answer: 38,
          },
          {
            type: "input",
            question: "في العلبة 24 شوكولاتة. أكلنا 9. كم بقيت؟",
            answer: 15,
          },
          {
            type: "input",
            question: "جمعت صوفيا 16 بطاقة الاثنين و 25 بطاقة الثلاثاء. كم لديها؟",
            answer: 41,
          },
          {
            type: "input",
            question: "لدى المزارع 35 دجاجة. باع 18. كم بقيت معه؟",
            answer: 17,
          },
          {
            type: "input",
            question: "في الفصل 14 بنت و 12 ولد. كم طالب في المجموع؟",
            answer: 26,
          },
          {
            type: "input",
            question: "لدى توم 42 ملصق. لصق 15 في ألبومه. كم بقي معه؟",
            answer: 27,
          },
          {
            type: "input",
            question: "اشترت الأم 28 بيضة. استعملت 12 لصنع كعكة. كم بقيت؟",
            answer: 16,
          },
          {
            type: "input",
            question: "على الشجرة 19 طائر. طار 8. كم بقي؟",
            answer: 11,
          },
        ],
      },
    },
    "3": {
      unit1: {
        fr: [
          {
            type: "input",
            question: "Écris en chiffres : trois cent vingt-cinq",
            answer: 325,
          },
          {
            type: "multiple",
            question: "Dans 456, le chiffre des centaines est :",
            options: ["4", "5", "6", "456"],
            correct: "4",
          },
          {
            type: "input",
            question: "Décompose 789 : ? + 80 + 9",
            answer: 700,
          },
          {
            type: "multiple",
            question: "Quel est le plus grand nombre ?",
            options: ["234", "243", "324", "342"],
            correct: "342",
          },
          {
            type: "input",
            question: "567 = 500 + 60 + ?",
            answer: 7,
          },
          {
            type: "multiple",
            question: "Range dans l'ordre croissant : 156, 165, 516, 561",
            options: ["156,165,516,561", "561,516,165,156", "516,561,156,165", "165,156,561,516"],
            correct: "156,165,516,561",
          },
          {
            type: "input",
            question: "Quel nombre vient juste après 299 ?",
            answer: 300,
          },
          {
            type: "multiple",
            question: "Dans 638, combien y a-t-il de dizaines ?",
            options: ["6", "3", "8", "63"],
            correct: "63",
          },
          {
            type: "input",
            question: "Écris le nombre qui a 4 centaines, 2 dizaines et 7 unités",
            answer: 427,
          },
          {
            type: "multiple",
            question: "Quel nombre est le plus proche de 500 ?",
            options: ["485", "495", "505", "515"],
            correct: "495",
          },
        ],
        ar: [
          {
            type: "input",
            question: "اكتب بالأرقام: ثلاثمائة وخمسة وعشرون",
            answer: 325,
          },
          {
            type: "multiple",
            question: "في 456، رقم المئات هو:",
            options: ["4", "5", "6", "456"],
            correct: "4",
          },
          {
            type: "input",
            question: "فكك 789: ؟ + 80 + 9",
            answer: 700,
          },
          {
            type: "multiple",
            question: "ما هو أكبر رقم؟",
            options: ["234", "243", "324", "342"],
            correct: "342",
          },
          {
            type: "input",
            question: "567 = 500 + 60 + ؟",
            answer: 7,
          },
          {
            type: "multiple",
            question: "رتب تصاعدياً: 156, 165, 516, 561",
            options: ["156,165,516,561", "561,516,165,156", "516,561,156,165", "165,156,561,516"],
            correct: "156,165,516,561",
          },
          {
            type: "input",
            question: "أي رقم يأتي مباشرة بعد 299؟",
            answer: 300,
          },
          {
            type: "multiple",
            question: "في 638، كم عشرة؟",
            options: ["6", "3", "8", "63"],
            correct: "63",
          },
          {
            type: "input",
            question: "اكتب الرقم الذي له 4 مئات و 2 عشرات و 7 وحدات",
            answer: 427,
          },
          {
            type: "multiple",
            question: "أي رقم أقرب إلى 500؟",
            options: ["485", "495", "505", "515"],
            correct: "495",
          },
        ],
      },
      unit2: {
        fr: [
          {
            type: "input",
            question: "234 + 156 = ?",
            answer: 390,
          },
          {
            type: "input",
            question: "567 - 289 = ?",
            answer: 278,
          },
          {
            type: "input",
            question: "7 × 8 = ?",
            answer: 56,
          },
          {
            type: "input",
            question: "63 ÷ 9 = ?",
            answer: 7,
          },
          {
            type: "multiple",
            question: "Pour calculer 6 × 7, je peux faire :",
            options: ["6 + 7", "(6 × 6) + 6", "(6 × 5) + (6 × 2)", "6 - 7"],
            correct: "(6 × 5) + (6 × 2)",
          },
          {
            type: "input",
            question: "345 + 278 = ?",
            answer: 623,
          },
          {
            type: "input",
            question: "9 × 6 = ?",
            answer: 54,
          },
          {
            type: "input",
            question: "72 ÷ 8 = ?",
            answer: 9,
          },
          {
            type: "multiple",
            question: "Dans la division 45 ÷ 5 = 9, le dividende est :",
            options: ["45", "5", "9", "40"],
            correct: "45",
          },
          {
            type: "input",
            question: "456 - 189 = ?",
            answer: 267,
          },
        ],
        ar: [
          {
            type: "input",
            question: "234 + 156 = ؟",
            answer: 390,
          },
          {
            type: "input",
            question: "567 - 289 = ؟",
            answer: 278,
          },
          {
            type: "input",
            question: "7 × 8 = ؟",
            answer: 56,
          },
          {
            type: "input",
            question: "63 ÷ 9 = ؟",
            answer: 7,
          },
          {
            type: "multiple",
            question: "لحساب 6 × 7، يمكنني أن أفعل:",
            options: ["6 + 7", "(6 × 6) + 6", "(6 × 5) + (6 × 2)", "6 - 7"],
            correct: "(6 × 5) + (6 × 2)",
          },
          {
            type: "input",
            question: "345 + 278 = ؟",
            answer: 623,
          },
          {
            type: "input",
            question: "9 × 6 = ؟",
            answer: 54,
          },
          {
            type: "input",
            question: "72 ÷ 8 = ؟",
            answer: 9,
          },
          {
            type: "multiple",
            question: "في القسمة 45 ÷ 5 = 9، المقسوم هو:",
            options: ["45", "5", "9", "40"],
            correct: "45",
          },
          {
            type: "input",
            question: "456 - 189 = ؟",
            answer: 267,
          },
        ],
      },
      unit3: {
        fr: [
          {
            type: "multiple",
            question: "Un angle droit mesure :",
            options: ["45°", "90°", "180°", "360°"],
            correct: "90°",
          },
          {
            type: "multiple",
            question: "Deux droites qui ne se rencontrent jamais sont :",
            options: ["Perpendiculaires", "Parallèles", "Sécantes", "Courbes"],
            correct: "Parallèles",
          },
          {
            type: "multiple",
            question: "Un triangle isocèle a :",
            options: ["3 côtés égaux", "2 côtés égaux", "Aucun côté égal", "4 côtés égaux"],
            correct: "2 côtés égaux",
          },
          {
            type: "multiple",
            question: "La symétrie d'une figure par rapport à un axe :",
            options: ["La réduit", "L'agrandit", "La reproduit identique", "La déforme"],
            correct: "La reproduit identique",
          },
          {
            type: "multiple",
            question: "Un losange a :",
            options: ["4 côtés égaux", "4 angles droits", "2 côtés parallèles", "3 côtés"],
            correct: "4 côtés égaux",
          },
          {
            type: "multiple",
            question: "Deux droites perpendiculaires forment :",
            options: ["Un angle aigu", "Un angle droit", "Un angle obtus", "Un angle plat"],
            correct: "Un angle droit",
          },
          {
            type: "multiple",
            question: "Un triangle équilatéral a :",
            options: ["2 côtés égaux", "3 côtés égaux", "Aucun côté égal", "4 côtés égaux"],
            correct: "3 côtés égaux",
          },
          {
            type: "multiple",
            question: "L'axe de symétrie d'un carré :",
            options: ["N'existe pas", "Il y en a 2", "Il y en a 4", "Il y en a 1"],
            correct: "Il y en a 4",
          },
          {
            type: "multiple",
            question: "Un parallélogramme a :",
            options: ["4 angles droits", "2 côtés parallèles", "4 côtés parallèles 2 à 2", "3 côtés"],
            correct: "4 côtés parallèles 2 à 2",
          },
          {
            type: "multiple",
            question: "Un angle obtus mesure :",
            options: ["Moins de 90°", "Exactement 90°", "Plus de 90°", "180°"],
            correct: "Plus de 90°",
          },
        ],
        ar: [
          {
            type: "multiple",
            question: "الزاوية القائمة تقيس:",
            options: ["45°", "90°", "180°", "360°"],
            correct: "90°",
          },
          {
            type: "multiple",
            question: "خطان لا يلتقيان أبداً هما:",
            options: ["متعامدان", "متوازيان", "متقاطعان", "منحنيان"],
            correct: "متوازيان",
          },
          {
            type: "multiple",
            question: "المثلث متساوي الساقين له:",
            options: ["3 أضلاع متساوية", "ضلعان متساويان", "لا أضلاع متساوية", "4 أضلاع متساوية"],
            correct: "ضلعان متساويان",
          },
          {
            type: "multiple",
            question: "تماثل شكل حول محور:",
            options: ["يصغره", "يكبره", "ينتج شكلاً مطابقاً", "يشوهه"],
            correct: "ينتج شكلاً مطابقاً",
          },
          {
            type: "multiple",
            question: "المعين له:",
            options: ["4 أضلاع متساوية", "4 زوايا قائمة", "ضلعان متوازيان", "3 أضلاع"],
            correct: "4 أضلاع متساوية",
          },
          {
            type: "multiple",
            question: "خطان متعامدان يشكلان:",
            options: ["زاوية حادة", "زاوية قائمة", "زاوية منفرجة", "زاوية مستقيمة"],
            correct: "زاوية قائمة",
          },
          {
            type: "multiple",
            question: "المثلث متساوي الأضلاع له:",
            options: ["ضلعان متساويان", "3 أضلاع متساوية", "لا أضلاع متساوية", "4 أضلاع متساوية"],
            correct: "3 أضلاع متساوية",
          },
          {
            type: "multiple",
            question: "محور التماثل للمربع:",
            options: ["غير موجود", "يوجد 2", "يوجد 4", "يوجد 1"],
            correct: "يوجد 4",
          },
          {
            type: "multiple",
            question: "متوازي الأضلاع له:",
            options: ["4 زوايا قائمة", "ضلعان متوازيان", "4 أضلاع متوازية اثنين اثنين", "3 أضلاع"],
            correct: "4 أضلاع متوازية اثنين اثنين",
          },
          {
            type: "multiple",
            question: "الزاوية المنفرجة تقيس:",
            options: ["أقل من 90°", "بالضبط 90°", "أكثر من 90°", "180°"],
            correct: "أكثر من 90°",
          },
        ],
      },
      unit4: {
        fr: [
          {
            type: "multiple",
            question: "1/2 représente :",
            options: ["Un entier", "Une moitié", "Un quart", "Un tiers"],
            correct: "Une moitié",
          },
          {
            type: "multiple",
            question: "Quelle fraction représente la partie colorée ? (2 parts sur 4)",
            options: ["1/4", "2/4", "3/4", "4/4"],
            correct: "2/4",
          },
          {
            type: "multiple",
            question: "1/4 + 1/4 = ?",
            options: ["1/8", "2/8", "2/4", "1/2"],
            correct: "2/4",
          },
          {
            type: "multiple",
            question: "Quelle fraction est la plus grande ?",
            options: ["1/2", "1/3", "1/4", "1/5"],
            correct: "1/2",
          },
          {
            type: "multiple",
            question: "3/3 = ?",
            options: ["0", "1", "3", "1/3"],
            correct: "1",
          },
          {
            type: "multiple",
            question: "Dans une pizza coupée en 8 parts, si je mange 3 parts, j'ai mangé :",
            options: ["3/5", "3/8", "5/8", "8/3"],
            correct: "3/8",
          },
          {
            type: "multiple",
            question: "2/4 est égal à :",
            options: ["1/2", "1/4", "4/2", "2/2"],
            correct: "1/2",
          },
          {
            type: "multiple",
            question: "Pour représenter 1/3, je divise en :",
            options: ["2 parts égales", "3 parts égales", "4 parts égales", "5 parts égales"],
            correct: "3 parts égales",
          },
          {
            type: "multiple",
            question: "Quelle fraction représente un entier ?",
            options: ["3/4", "4/3", "4/4", "1/4"],
            correct: "4/4",
          },
          {
            type: "multiple",
            question: "1/5 + 2/5 = ?",
            options: ["3/10", "3/5", "1/5", "2/5"],
            correct: "3/5",
          },
        ],
        ar: [
          {
            type: "multiple",
            question: "1/2 يمثل:",
            options: ["عدد صحيح", "نصف", "ربع", "ثلث"],
            correct: "نصف",
          },
          {
            type: "multiple",
            question: "أي كسر يمثل الجزء الملون؟ (جزءان من 4)",
            options: ["1/4", "2/4", "3/4", "4/4"],
            correct: "2/4",
          },
          {
            type: "multiple",
            question: "1/4 + 1/4 = ؟",
            options: ["1/8", "2/8", "2/4", "1/2"],
            correct: "2/4",
          },
          {
            type: "multiple",
            question: "أي كسر أكبر؟",
            options: ["1/2", "1/3", "1/4", "1/5"],
            correct: "1/2",
          },
          {
            type: "multiple",
            question: "3/3 = ؟",
            options: ["0", "1", "3", "1/3"],
            correct: "1",
          },
          {
            type: "multiple",
            question: "في بيتزا مقطعة إلى 8 قطع، إذا أكلت 3 قطع، فقد أكلت:",
            options: ["3/5", "3/8", "5/8", "8/3"],
            correct: "3/8",
          },
          {
            type: "multiple",
            question: "2/4 يساوي:",
            options: ["1/2", "1/4", "4/2", "2/2"],
            correct: "1/2",
          },
          {
            type: "multiple",
            question: "لتمثيل 1/3، أقسم إلى:",
            options: ["جزءين متساويين", "3 أجزاء متساوية", "4 أجزاء متساوية", "5 أجزاء متساوية"],
            correct: "3 أجزاء متساوية",
          },
          {
            type: "multiple",
            question: "أي كسر يمثل عدداً صحيحاً؟",
            options: ["3/4", "4/3", "4/4", "1/4"],
            correct: "4/4",
          },
          {
            type: "multiple",
            question: "1/5 + 2/5 = ؟",
            options: ["3/10", "3/5", "1/5", "2/5"],
            correct: "3/5",
          },
        ],
      },
      unit5: {
        fr: [
          {
            type: "input",
            question: "Mesure cette ligne avec ta règle : _______ (12 cm)",
            answer: 12,
          },
          {
            type: "multiple",
            question: "Pour mesurer la hauteur d'une porte, j'utilise :",
            options: ["Le centimètre", "Le mètre", "Le kilomètre", "Le millimètre"],
            correct: "Le mètre",
          },
          {
            type: "input",
            question: "3 mètres = ? centimètres",
            answer: 300,
          },
          {
            type: "multiple",
            question: "Quelle unité pour peser une pomme ?",
            options: ["Le gramme", "Le kilogramme", "La tonne", "Le litre"],
            correct: "Le gramme",
          },
          {
            type: "input",
            question: "2 kilogrammes = ? grammes",
            answer: 2000,
          },
          {
            type: "multiple",
            question: "Pour mesurer l'eau dans une bouteille, j'utilise :",
            options: ["Le gramme", "Le mètre", "Le litre", "Le centimètre"],
            correct: "Le litre",
          },
          {
            type: "input",
            question: "Combien de secondes dans 2 minutes ?",
            answer: 120,
          },
          {
            type: "multiple",
            question: "Il est 14h30. En langage courant, il est :",
            options: ["2h30 du matin", "2h30 de l'après-midi", "14h30 du soir", "4h30"],
            correct: "2h30 de l'après-midi",
          },
          {
            type: "input",
            question: "1 heure et demie = ? minutes",
            answer: 90,
          },
          {
            type: "multiple",
            question: "Pour mesurer la distance entre deux villes, j'utilise :",
            options: ["Le mètre", "Le centimètre", "Le kilomètre", "Le millimètre"],
            correct: "Le kilomètre",
          },
        ],
        ar: [
          {
            type: "input",
            question: "قس هذا الخط بالمسطرة: _______ (12 سم)",
            answer: 12,
          },
          {
            type: "multiple",
            question: "لقياس ارتفاع الباب، أستخدم:",
            options: ["السنتيمتر", "المتر", "الكيلومتر", "المليمتر"],
            correct: "المتر",
          },
          {
            type: "input",
            question: "3 أمتار = ؟ سنتيمتر",
            answer: 300,
          },
          {
            type: "multiple",
            question: "أي وحدة لوزن التفاحة؟",
            options: ["الغرام", "الكيلوغرام", "الطن", "اللتر"],
            correct: "الغرام",
          },
          {
            type: "input",
            question: "2 كيلوغرام = ؟ غرام",
            answer: 2000,
          },
          {
            type: "multiple",
            question: "لقياس الماء في الزجاجة، أستخدم:",
            options: ["الغرام", "المتر", "اللتر", "السنتيمتر"],
            correct: "اللتر",
          },
          {
            type: "input",
            question: "كم ثانية في دقيقتين؟",
            answer: 120,
          },
          {
            type: "multiple",
            question: "الساعة 14:30. باللغة العادية، الساعة:",
            options: ["2:30 صباحاً", "2:30 بعد الظهر", "14:30 مساءً", "4:30"],
            correct: "2:30 بعد الظهر",
          },
          {
            type: "input",
            question: "ساعة ونصف = ؟ دقيقة",
            answer: 90,
          },
          {
            type: "multiple",
            question: "لقياس المسافة بين مدينتين، أستخدم:",
            options: ["المتر", "السنتيمتر", "الكيلومتر", "المليمتر"],
            correct: "الكيلومتر",
          },
        ],
      },
      unit6: {
        fr: [
          {
            type: "input",
            question: "Paul a 24 billes. Il les partage équitablement entre ses 3 amis. Combien chaque ami reçoit-il ?",
            answer: 8,
          },
          {
            type: "input",
            question: "Une boulangère fait 5 pains par heure. Combien en fait-elle en 4 heures ?",
            answer: 20,
          },
          {
            type: "input",
            question: "Marie achète 3 paquets de 8 bonbons. Combien a-t-elle de bonbons au total ?",
            answer: 24,
          },
          {
            type: "input",
            question: "Un fermier a 45 œufs. Il les met dans des boîtes de 9. Combien de boîtes peut-il remplir ?",
            answer: 5,
          },
          {
            type: "input",
            question:
              "Sophie a 15 euros. Elle achète un livre à 8 euros et un stylo à 3 euros. Combien lui reste-t-il ?",
            answer: 4,
          },
          {
            type: "input",
            question: "Dans une classe de 28 élèves, il y a 12 filles. Combien y a-t-il de garçons ?",
            answer: 16,
          },
          {
            type: "input",
            question:
              "Tom collectionne des cartes. Il en a 36. Il en donne 9 à son frère et achète 15 nouvelles cartes. Combien en a-t-il maintenant ?",
            answer: 42,
          },
          {
            type: "input",
            question: "Un parking a 6 rangées de 12 places chacune. Combien y a-t-il de places au total ?",
            answer: 72,
          },
          {
            type: "input",
            question:
              "Maman achète 4 paquets de yaourts. Chaque paquet contient 6 yaourts. Elle en mange 5. Combien en reste-t-il ?",
            answer: 19,
          },
          {
            type: "input",
            question: "Un magasin vend 8 vélos par jour. Combien en vend-il en une semaine (7 jours) ?",
            answer: 56,
          },
        ],
        ar: [
          {
            type: "input",
            question: "لدى بول 24 كرة. يقسمها بالتساوي بين أصدقائه الثلاثة. كم يحصل كل صديق؟",
            answer: 8,
          },
          {
            type: "input",
            question: "تصنع الخبازة 5 أرغفة في الساعة. كم تصنع في 4 ساعات؟",
            answer: 20,
          },
          {
            type: "input",
            question: "اشترت مريم 3 علب من 8 حلوى. كم حلوى لديها في المجموع؟",
            answer: 24,
          },
          {
            type: "input",
            question: "لدى المزارع 45 بيضة. يضعها في علب من 9. كم علبة يمكنه ملؤها؟",
            answer: 5,
          },
          {
            type: "input",
            question: "لدى صوفيا 15 يورو. اشترت كتاباً بـ 8 يورو وقلماً بـ 3 يورو. كم بقي معها؟",
            answer: 4,
          },
          {
            type: "input",
            question: "في فصل من 28 طالب، يوجد 12 بنت. كم عدد الأولاد؟",
            answer: 16,
          },
          {
            type: "input",
            question: "يجمع توم البطاقات. لديه 36. أعطى 9 لأخيه واشترى 15 جديدة. كم لديه الآن؟",
            answer: 42,
          },
          {
            type: "input",
            question: "في موقف سيارات 6 صفوف من 12 مكان لكل صف. كم مكان في المجموع؟",
            answer: 72,
          },
          {
            type: "input",
            question: "اشترت الأم 4 علب لبن. كل علبة تحتوي على 6. أكلت 5. كم بقي؟",
            answer: 19,
          },
          {
            type: "input",
            question: "يبيع المتجر 8 دراجات يومياً. كم يبيع في أسبوع (7 أيام)؟",
            answer: 56,
          },
        ],
      },
    },
    "4": {
      unit1: {
        fr: [
          {
            type: "input",
            question: "Écris en chiffres : huit mille quatre cent vingt-trois",
            answer: 8423,
          },
          {
            type: "multiple",
            question: "Dans 5 672, le chiffre des milliers est :",
            options: ["5", "6", "7", "2"],
            correct: "5",
          },
          {
            type: "input",
            question: "Décompose 3 456 : ? + 400 + 50 + 6",
            answer: 3000,
          },
          {
            type: "multiple",
            question: "Quel est le plus grand nombre ?",
            options: ["2 345", "2 354", "2 435", "2 453"],
            correct: "2 453",
          },
          {
            type: "input",
            question: "7 892 = 7 000 + 800 + 90 + ?",
            answer: 2,
          },
          {
            type: "multiple",
            question: "Range dans l'ordre décroissant : 1 234, 1 243, 1 324, 1 342",
            options: [
              "1 342, 1 324, 1 243, 1 234",
              "1 234, 1 243, 1 324, 1 342",
              "1 243, 1 234, 1 342, 1 324",
              "1 324, 1 342, 1 234, 1 243",
            ],
            correct: "1 342, 1 324, 1 243, 1 234",
          },
          {
            type: "input",
            question: "Quel nombre vient juste avant 5 000 ?",
            answer: 4999,
          },
          {
            type: "multiple",
            question: "Dans 6 789, combien y a-t-il de centaines ?",
            options: ["6", "7", "67", "678"],
            correct: "67",
          },
          {
            type: "input",
            question: "Écris le nombre qui a 3 milliers, 5 centaines, 2 dizaines et 8 unités",
            answer: 3528,
          },
          {
            type: "multiple",
            question: "Quel nombre est le plus proche de 2 500 ?",
            options: ["2 485", "2 495", "2 505", "2 515"],
            correct: "2 505",
          },
        ],
        ar: [
          {
            type: "input",
            question: "اكتب بالأرقام: ثمانية آلاف وأربعمائة وثلاثة وعشرون",
            answer: 8423,
          },
          {
            type: "multiple",
            question: "في 5672، رقم الآلاف هو:",
            options: ["5", "6", "7", "2"],
            correct: "5",
          },
          {
            type: "input",
            question: "فكك 3456: ؟ + 400 + 50 + 6",
            answer: 3000,
          },
          {
            type: "multiple",
            question: "ما هو أكبر رقم؟",
            options: ["2345", "2354", "2435", "2453"],
            correct: "2453",
          },
          {
            type: "input",
            question: "7892 = 7000 + 800 + 90 + ؟",
            answer: 2,
          },
          {
            type: "multiple",
            question: "رتب تنازلياً: 1234, 1243, 1324, 1342",
            options: [
              "1342, 1324, 1243, 1234",
              "1234, 1243, 1324, 1342",
              "1243, 1234, 1342, 1324",
              "1324, 1342, 1234, 1243",
            ],
            correct: "1342, 1324, 1243, 1234",
          },
          {
            type: "input",
            question: "أي رقم يأتي مباشرة قبل 5000؟",
            answer: 4999,
          },
          {
            type: "multiple",
            question: "في 6789، كم مئة؟",
            options: ["6", "7", "67", "678"],
            correct: "67",
          },
          {
            type: "input",
            question: "اكتب الرقم الذي له 3 آلاف و 5 مئات و 2 عشرات و 8 وحدات",
            answer: 3528,
          },
          {
            type: "multiple",
            question: "أي رقم أقرب إلى 2500؟",
            options: ["2485", "2495", "2505", "2515"],
            correct: "2505",
          },
        ],
      },
      unit2: {
        fr: [
          {
            type: "input",
            question: "1 234 + 2 567 = ?",
            answer: 3801,
          },
          {
            type: "input",
            question: "5 000 - 1 234 = ?",
            answer: 3766,
          },
          {
            type: "input",
            question: "23 × 45 = ?",
            answer: 1035,
          },
          {
            type: "input",
            question: "144 ÷ 12 = ?",
            answer: 12,
          },
          {
            type: "multiple",
            question: "Pour calculer 25 × 16, je peux faire :",
            options: ["25 × 10 + 25 × 6", "25 × 20 - 25 × 4", "Les deux", "Aucune"],
            correct: "Les deux",
          },
          {
            type: "input",
            question: "2 345 + 1 789 = ?",
            answer: 4134,
          },
          {
            type: "input",
            question: "34 × 28 = ?",
            answer: 952,
          },
          {
            type: "input",
            question: "168 ÷ 14 = ?",
            answer: 12,
          },
          {
            type: "multiple",
            question: "Dans la division 156 ÷ 12 = 13, le reste est :",
            options: ["0", "1", "2", "3"],
            correct: "0",
          },
          {
            type: "input",
            question: "4 567 - 1 890 = ?",
            answer: 2677,
          },
        ],
        ar: [
          {
            type: "input",
            question: "1234 + 2567 = ؟",
            answer: 3801,
          },
          {
            type: "input",
            question: "5000 - 1234 = ؟",
            answer: 3766,
          },
          {
            type: "input",
            question: "23 × 45 = ؟",
            answer: 1035,
          },
          {
            type: "input",
            question: "144 ÷ 12 = ؟",
            answer: 12,
          },
          {
            type: "multiple",
            question: "لحساب 25 × 16، يمكنني أن أفعل:",
            options: ["25 × 10 + 25 × 6", "25 × 20 - 25 × 4", "الاثنان", "لا شيء"],
            correct: "الاثنان",
          },
          {
            type: "input",
            question: "2345 + 1789 = ؟",
            answer: 4134,
          },
          {
            type: "input",
            question: "34 × 28 = ؟",
            answer: 952,
          },
          {
            type: "input",
            question: "168 ÷ 14 = ؟",
            answer: 12,
          },
          {
            type: "multiple",
            question: "في القسمة 156 ÷ 12 = 13، الباقي هو:",
            options: ["0", "1", "2", "3"],
            correct: "0",
          },
          {
            type: "input",
            question: "4567 - 1890 = ؟",
            answer: 2677,
          },
        ],
      },
      unit3: {
        fr: [
          {
            type: "multiple",
            question: "3/4 et 6/8 sont :",
            options: ["Différentes", "Équivalentes", "Incomparables", "Fausses"],
            correct: "Équivalentes",
          },
          {
            type: "input",
            question: "Écris 0,5 sous forme de fraction",
            answer: "1/2",
            type_answer: "text",
          },
          {
            type: "multiple",
            question: "Quel nombre décimal représente 3/4 ?",
            options: ["0,25", "0,5", "0,75", "1,25"],
            correct: "0,75",
          },
          {
            type: "input",
            question: "2,5 + 1,3 = ?",
            answer: 3.8,
          },
          {
            type: "multiple",
            question: "Dans 4,67, le chiffre des dixièmes est :",
            options: ["4", "6", "7", "67"],
            correct: "6",
          },
          {
            type: "input",
            question: "Simplifie 8/12",
            answer: "2/3",
            type_answer: "text",
          },
          {
            type: "multiple",
            question: "Quel est le plus grand nombre ?",
            options: ["2,3", "2,03", "2,30", "2,300"],
            correct: "2,3",
          },
          {
            type: "input",
            question: "5,2 - 2,8 = ?",
            answer: 2.4,
          },
          {
            type: "multiple",
            question: "0,1 représente :",
            options: ["Un dixième", "Un centième", "Un millième", "Un entier"],
            correct: "Un dixième",
          },
          {
            type: "input",
            question: "Écris 7/10 en nombre décimal",
            answer: 0.7,
          },
        ],
        ar: [
          {
            type: "multiple",
            question: "3/4 و 6/8 هما:",
            options: ["مختلفان", "متكافئان", "غير قابلان للمقارنة", "خاطئان"],
            correct: "متكافئان",
          },
          {
            type: "input",
            question: "اكتب 0.5 على شكل كسر",
            answer: "1/2",
            type_answer: "text",
          },
          {
            type: "multiple",
            question: "أي رقم عشري يمثل 3/4؟",
            options: ["0.25", "0.5", "0.75", "1.25"],
            correct: "0.75",
          },
          {
            type: "input",
            question: "2.5 + 1.3 = ؟",
            answer: 3.8,
          },
          {
            type: "multiple",
            question: "في 4.67، رقم الأعشار هو:",
            options: ["4", "6", "7", "67"],
            correct: "6",
          },
          {
            type: "input",
            question: "بسط 8/12",
            answer: "2/3",
            type_answer: "text",
          },
          {
            type: "multiple",
            question: "ما هو أكبر رقم؟",
            options: ["2.3", "2.03", "2.30", "2.300"],
            correct: "2.3",
          },
          {
            type: "input",
            question: "5.2 - 2.8 = ؟",
            answer: 2.4,
          },
          {
            type: "multiple",
            question: "0.1 يمثل:",
            options: ["عُشر", "جُزء من مئة", "جُزء من ألف", "عدد صحيح"],
            correct: "عُشر",
          },
          {
            type: "input",
            question: "اكتب 7/10 كرقم عشري",
            answer: 0.7,
          },
        ],
      },
      unit4: {
        fr: [
          {
            type: "input",
            question: "Calcule le périmètre d'un carré de côté 8 cm",
            answer: 32,
          },
          {
            type: "input",
            question: "Calcule l'aire d'un rectangle de longueur 12 cm et largeur 5 cm",
            answer: 60,
          },
          {
            type: "multiple",
            question: "Un angle de 45° est :",
            options: ["Droit", "Aigu", "Obtus", "Plat"],
            correct: "Aigu",
          },
          {
            type: "input",
            question: "Combien mesure un angle droit ?",
            answer: 90,
          },
          {
            type: "multiple",
            question: "Le périmètre d'un triangle équilatéral de côté 6 cm est :",
            options: ["12 cm", "18 cm", "24 cm", "36 cm"],
            correct: "18 cm",
          },
          {
            type: "input",
            question: "L'aire d'un carré de côté 7 cm est ?",
            answer: 49,
          },
          {
            type: "multiple",
            question: "Un angle de 120° est :",
            options: ["Droit", "Aigu", "Obtus", "Plat"],
            correct: "Obtus",
          },
          {
            type: "input",
            question: "Le périmètre d'un rectangle de longueur 15 cm et largeur 8 cm est ?",
            answer: 46,
          },
          {
            type: "multiple",
            question: "Pour calculer l'aire d'un triangle, j'utilise la formule :",
            options: ["base × hauteur", "(base × hauteur) ÷ 2", "base + hauteur", "2 × (base + hauteur)"],
            correct: "(base × hauteur) ÷ 2",
          },
          {
            type: "input",
            question: "L'aire d'un triangle de base 10 cm et hauteur 6 cm est ?",
            answer: 30,
          },
        ],
        ar: [
          {
            type: "input",
            question: "احسب محيط مربع ضلعه 8 سم",
            answer: 32,
          },
          {
            type: "input",
            question: "احسب مساحة مستطيل طوله 12 سم وعرضه 5 سم",
            answer: 60,
          },
          {
            type: "multiple",
            question: "زاوية 45° هي:",
            options: ["قائمة", "حادة", "منفرجة", "مستقيمة"],
            correct: "حادة",
          },
          {
            type: "input",
            question: "كم تقيس الزاوية القائمة؟",
            answer: 90,
          },
          {
            type: "multiple",
            question: "محيط مثلث متساوي الأضلاع ضلعه 6 سم هو:",
            options: ["12 سم", "18 سم", "24 سم", "36 سم"],
            correct: "18 سم",
          },
          {
            type: "input",
            question: "مساحة مربع ضلعه 7 سم هي؟",
            answer: 49,
          },
          {
            type: "multiple",
            question: "زاوية 120° هي:",
            options: ["قائمة", "حادة", "منفرجة", "مستقيمة"],
            correct: "منفرجة",
          },
          {
            type: "input",
            question: "محيط مستطيل طوله 15 سم وعرضه 8 سم هو؟",
            answer: 46,
          },
          {
            type: "multiple",
            question: "لحساب مساحة المثلث، أستخدم القانون:",
            options: [
              "القاعدة × الارتفاع",
              "(القاعدة × الارتفاع) ÷ 2",
              "القاعدة + الارتفاع",
              "2 × (القاعدة + الارتفاع)",
            ],
            correct: "(القاعدة × الارتفاع) ÷ 2",
          },
          {
            type: "input",
            question: "مساحة مثلث قاعدته 10 سم وارتفاعه 6 سم هي؟",
            answer: 30,
          },
        ],
      },
      unit5: {
        fr: [
          {
            type: "multiple",
            question: "Dans un tableau de proportionnalité, si une grandeur double, l'autre :",
            options: ["Reste la même", "Double aussi", "Se divise par 2", "Triple"],
            correct: "Double aussi",
          },
          {
            type: "input",
            question: "Si 3 pommes coûtent 6 euros, combien coûtent 5 pommes ?",
            answer: 10,
          },
          {
            type: "multiple",
            question: "Une échelle au 1/100 signifie que :",
            options: [
              "1 cm sur le plan = 100 cm en réalité",
              "100 cm sur le plan = 1 cm en réalité",
              "1 m sur le plan = 100 m en réalité",
              "C'est impossible",
            ],
            correct: "1 cm sur le plan = 100 cm en réalité",
          },
          {
            type: "input",
            question: "Un robinet remplit 12 litres en 3 minutes. Combien de litres en 7 minutes ?",
            answer: 28,
          },
          {
            type: "multiple",
            question: "25% de 200 = ?",
            options: ["25", "50", "75", "100"],
            correct: "50",
          },
          {
            type: "input",
            question: "Si 4 kg de pommes coûtent 12 euros, combien coûte 1 kg ?",
            answer: 3,
          },
          {
            type: "multiple",
            question: "Sur une carte à l'échelle 1/50 000, 2 cm représentent :",
            options: ["100 m", "500 m", "1 km", "2 km"],
            correct: "1 km",
          },
          {
            type: "input",
            question: "Une voiture roule à 60 km/h. Quelle distance parcourt-elle en 2h30 ?",
            answer: 150,
          },
          {
            type: "multiple",
            question: "10% de 80 = ?",
            options: ["8", "10", "18", "88"],
            correct: "8",
          },
          {
            type: "input",
            question: "Si 6 ouvriers construisent un mur en 8 jours, combien de jours pour 4 ouvriers ?",
            answer: 12,
          },
        ],
        ar: [
          {
            type: "multiple",
            question: "في جدول التناسب، إذا تضاعف مقدار، فإن الآخر:",
            options: ["يبقى كما هو", "يتضاعف أيضاً", "ينقسم على 2", "يتضاعف ثلاث مرات"],
            correct: "يتضاعف أيضاً",
          },
          {
            type: "input",
            question: "إذا كانت 3 تفاحات تكلف 6 يورو، كم تكلف 5 تفاحات؟",
            answer: 10,
          },
          {
            type: "multiple",
            question: "مقياس 1/100 يعني أن:",
            options: [
              "1 سم على الخطة = 100 سم في الواقع",
              "100 سم على الخطة = 1 سم في الواقع",
              "1 م على الخطة = 100 م في الواقع",
              "مستحيل",
            ],
            correct: "1 سم على الخطة = 100 سم في الواقع",
          },
          {
            type: "input",
            question: "صنبور يملأ 12 لتر في 3 دقائق. كم لتر في 7 دقائق؟",
            answer: 28,
          },
          {
            type: "multiple",
            question: "25% من 200 = ؟",
            options: ["25", "50", "75", "100"],
            correct: "50",
          },
          {
            type: "input",
            question: "إذا كانت 4 كغ تفاح تكلف 12 يورو، كم يكلف 1 كغ؟",
            answer: 3,
          },
          {
            type: "multiple",
            question: "على خريطة بمقياس 1/50000، 2 سم تمثل:",
            options: ["100 م", "500 م", "1 كم", "2 كم"],
            correct: "1 كم",
          },
          {
            type: "input",
            question: "سيارة تسير بسرعة 60 كم/س. أي مسافة تقطع في 2س30د؟",
            answer: 150,
          },
          {
            type: "multiple",
            question: "10% من 80 = ؟",
            options: ["8", "10", "18", "88"],
            correct: "8",
          },
          {
            type: "input",
            question: "إذا بنى 6 عمال جداراً في 8 أيام، كم يوم يحتاج 4 عمال؟",
            answer: 12,
          },
        ],
      },
      unit6: {
        fr: [
          {
            type: "input",
            question:
              "Marie a 48 euros. Elle achète un livre à 15 euros, un stylo à 8 euros et un cahier à 12 euros. Combien lui reste-t-il ?",
            answer: 13,
          },
          {
            type: "input",
            question:
              "Un magasin vend 25 vélos le lundi, 18 le mardi et 32 le mercredi. Combien en a-t-il vendus en 3 jours ?",
            answer: 75,
          },
          {
            type: "input",
            question:
              "Paul collectionne des timbres. Il en a 156. Il en achète 24 nouveaux et en donne 38 à son ami. Combien en a-t-il maintenant ?",
            answer: 142,
          },
          {
            type: "input",
            question: "Une école a 8 classes de 28 élèves chacune. Combien y a-t-il d'élèves au total ?",
            answer: 224,
          },
          {
            type: "input",
            question: "Sophie économise 15 euros par mois. Combien aura-t-elle économisé en 8 mois ?",
            answer: 120,
          },
          {
            type: "input",
            question: "Un fermier a 144 œufs. Il les met dans des boîtes de 12. Combien de boîtes peut-il remplir ?",
            answer: 12,
          },
          {
            type: "input",
            question:
              "Tom achète 3 paquets de 16 cartes et 2 paquets de 24 cartes. Combien a-t-il de cartes au total ?",
            answer: 96,
          },
          {
            type: "input",
            question:
              "Une piscine contient 2 400 litres d'eau. On en vide 675 litres le matin et 425 litres l'après-midi. Combien reste-t-il d'eau ?",
            answer: 1300,
          },
          {
            type: "input",
            question:
              "Un parking a 12 rangées de 15 places chacune. 108 places sont occupées. Combien de places sont libres ?",
            answer: 72,
          },
          {
            type: "input",
            question: "Maman achète 5 paquets de 8 yaourts. La famille en mange 23. Combien en reste-t-il ?",
            answer: 17,
          },
        ],
        ar: [
          {
            type: "input",
            question: "لدى مريم 48 يورو. اشترت كتاباً بـ 15 يورو وقلماً بـ 8 يورو ودفتراً بـ 12 يورو. كم بقي معها؟",
            answer: 13,
          },
          {
            type: "input",
            question: "باع متجر 25 دراجة الاثنين و 18 الثلاثاء و 32 الأربعاء. كم باع في 3 أيام؟",
            answer: 75,
          },
          {
            type: "input",
            question: "يجمع بول الطوابع. لديه 156. اشترى 24 جديدة وأعطى 38 لصديقه. كم لديه الآن؟",
            answer: 142,
          },
          {
            type: "input",
            question: "في مدرسة 8 فصول من 28 طالب لكل فصل. كم طالب في المجموع؟",
            answer: 224,
          },
          {
            type: "input",
            question: "توفر صوفيا 15 يورو شهرياً. كم ستوفر في 8 أشهر؟",
            answer: 120,
          },
          {
            type: "input",
            question: "لدى المزارع 144 بيضة. يضعها في علب من 12. كم علبة يمكنه ملؤها؟",
            answer: 12,
          },
          {
            type: "input",
            question: "اشترى توم 3 علب من 16 بطاقة و 2 علب من 24 بطاقة. كم بطاقة لديه في المجموع؟",
            answer: 96,
          },
          {
            type: "input",
            question: "مسبح يحتوي على 2400 لتر ماء. أفرغنا 675 لتر صباحاً و 425 لتر بعد الظهر. كم بقي من الماء؟",
            answer: 1300,
          },
          {
            type: "input",
            question: "موقف سيارات له 12 صف من 15 مكان لكل صف. 108 أماكن مشغولة. كم مكان فارغ؟",
            answer: 72,
          },
          {
            type: "input",
            question: "اشترت الأم 5 علب من 8 لبن. أكلت العائلة 23. كم بقي؟",
            answer: 17,
          },
        ],
      },
    },
    "5": {
      unit1: {
        fr: [
          {
            type: "input",
            question: "Calcule : 12 567 + 8 934",
            answer: 21501,
          },
          {
            type: "input",
            question: "Calcule : 15,67 + 23,8",
            answer: 39.47,
          },
          {
            type: "multiple",
            question: "Quel est le résultat de 2,5 × 4 ?",
            options: ["8,5", "10", "10,5", "12"],
            correct: "10",
          },
          {
            type: "input",
            question: "Calcule : 456,7 - 189,25",
            answer: 267.45,
          },
          {
            type: "multiple",
            question: "Dans 45,678, le chiffre des millièmes est :",
            options: ["4", "5", "7", "8"],
            correct: "8",
          },
          {
            type: "input",
            question: "Calcule : 3,6 × 2,5",
            answer: 9,
          },
          {
            type: "multiple",
            question: "Quel nombre est égal à 3 × 10³ ?",
            options: ["30", "300", "3 000", "30 000"],
            correct: "3 000",
          },
          {
            type: "input",
            question: "Calcule : 84,6 ÷ 6",
            answer: 14.1,
          },
          {
            type: "multiple",
            question: "La racine carrée de 64 est :",
            options: ["6", "7", "8", "9"],
            correct: "8",
          },
          {
            type: "input",
            question: "Calcule : 2⁴ (2 puissance 4)",
            answer: 16,
          },
        ],
        ar: [
          {
            type: "input",
            question: "احسب: 12567 + 8934",
            answer: 21501,
          },
          {
            type: "input",
            question: "احسب: 15.67 + 23.8",
            answer: 39.47,
          },
          {
            type: "multiple",
            question: "ما هو ناتج 2.5 × 4؟",
            options: ["8.5", "10", "10.5", "12"],
            correct: "10",
          },
          {
            type: "input",
            question: "احسب: 456.7 - 189.25",
            answer: 267.45,
          },
          {
            type: "multiple",
            question: "في 45.678، رقم الأجزاء من الألف هو:",
            options: ["4", "5", "7", "8"],
            correct: "8",
          },
          {
            type: "input",
            question: "احسب: 3.6 × 2.5",
            answer: 9,
          },
          {
            type: "multiple",
            question: "أي رقم يساوي 3 × 10³؟",
            options: ["30", "300", "3000", "30000"],
            correct: "3000",
          },
          {
            type: "input",
            question: "احسب: 84.6 ÷ 6",
            answer: 14.1,
          },
          {
            type: "multiple",
            question: "الجذر التربيعي لـ 64 هو:",
            options: ["6", "7", "8", "9"],
            correct: "8",
          },
          {
            type: "input",
            question: "احسب: 2⁴ (2 أس 4)",
            answer: 16,
          },
        ],
      },
      unit2: {
        fr: [
          {
            type: "input",
            question: "Calcule : 3/4 + 1/4",
            answer: "4/4",
            type_answer: "text",
          },
          {
            type: "input",
            question: "Calcule : 5/6 - 2/6",
            answer: "3/6",
            type_answer: "text",
          },
          {
            type: "multiple",
            question: "Quelle fraction est équivalente à 2/3 ?",
            options: ["4/6", "3/4", "5/7", "6/8"],
            correct: "4/6",
          },
          {
            type: "input",
            question: "Calcule : 2/5 + 1/5",
            answer: "3/5",
            type_answer: "text",
          },
          {
            type: "multiple",
            question: "Pour additionner 1/3 + 1/4, je dois :",
            options: [
              "Additionner les numérateurs",
              "Trouver un dénominateur commun",
              "Multiplier les fractions",
              "Les soustraire",
            ],
            correct: "Trouver un dénominateur commun",
          },
          {
            type: "input",
            question: "Simplifie : 6/9",
            answer: "2/3",
            type_answer: "text",
          },
          {
            type: "multiple",
            question: "3/4 de 20 = ?",
            options: ["12", "15", "16", "18"],
            correct: "15",
          },
          {
            type: "input",
            question: "Calcule : 7/8 - 3/8",
            answer: "4/8",
            type_answer: "text",
          },
          {
            type: "multiple",
            question: "Quelle fraction représente 0,25 ?",
            options: ["1/2", "1/3", "1/4", "1/5"],
            correct: "1/4",
          },
          {
            type: "input",
            question: "Calcule : 2/3 × 3",
            answer: "6/3",
            type_answer: "text",
          },
        ],
        ar: [
          {
            type: "input",
            question: "احسب: 3/4 + 1/4",
            answer: "4/4",
            type_answer: "text",
          },
          {
            type: "input",
            question: "احسب: 5/6 - 2/6",
            answer: "3/6",
            type_answer: "text",
          },
          {
            type: "multiple",
            question: "أي كسر يكافئ 2/3؟",
            options: ["4/6", "3/4", "5/7", "6/8"],
            correct: "4/6",
          },
          {
            type: "input",
            question: "احسب: 2/5 + 1/5",
            answer: "3/5",
            type_answer: "text",
          },
          {
            type: "multiple",
            question: "لجمع 1/3 + 1/4، يجب أن:",
            options: ["أجمع البسطين", "أجد مقام مشترك", "أضرب الكسرين", "أطرحهما"],
            correct: "أجد مقام مشترك",
          },
          {
            type: "input",
            question: "بسط: 6/9",
            answer: "2/3",
            type_answer: "text",
          },
          {
            type: "multiple",
            question: "3/4 من 20 = ؟",
            options: ["12", "15", "16", "18"],
            correct: "15",
          },
          {
            type: "input",
            question: "احسب: 7/8 - 3/8",
            answer: "4/8",
            type_answer: "text",
          },
          {
            type: "multiple",
            question: "أي كسر يمثل 0.25؟",
            options: ["1/2", "1/3", "1/4", "1/5"],
            correct: "1/4",
          },
          {
            type: "input",
            question: "احسب: 2/3 × 3",
            answer: "6/3",
            type_answer: "text",
          },
        ],
      },
      unit3: {
        fr: [
          {
            type: "multiple",
            question: "Un cube a combien de faces ?",
            options: ["4", "6", "8", "12"],
            correct: "6",
          },
          {
            type: "input",
            question: "Calcule le volume d'un cube d'arête 5 cm",
            answer: 125,
          },
          {
            type: "multiple",
            question: "Un cylindre a combien de bases ?",
            options: ["1", "2", "3", "4"],
            correct: "2",
          },
          {
            type: "input",
            question: "Calcule le volume d'un pavé de longueur 8 cm, largeur 5 cm et hauteur 3 cm",
            answer: 120,
          },
          {
            type: "multiple",
            question: "Une pyramide à base carrée a combien de faces ?",
            options: ["4", "5", "6", "8"],
            correct: "5",
          },
          {
            type: "input",
            question: "Combien d'arêtes a un cube ?",
            answer: 12,
          },
          {
            type: "multiple",
            question: "Pour construire un angle de 60°, j'utilise :",
            options: ["Une équerre", "Un compas", "Une règle", "Un rapporteur"],
            correct: "Un rapporteur",
          },
          {
            type: "input",
            question: "Combien de sommets a une pyramide à base triangulaire ?",
            answer: 4,
          },
          {
            type: "multiple",
            question: "Deux droites parallèles :",
            options: ["Se coupent", "Ne se coupent jamais", "Se coupent à angle droit", "Sont courbes"],
            correct: "Ne se coupent jamais",
          },
          {
            type: "input",
            question: "Calcule l'aire d'un disque de rayon 3 cm (π ≈ 3,14)",
            answer: 28.26,
          },
        ],
        ar: [
          {
            type: "multiple",
            question: "كم وجه للمكعب؟",
            options: ["4", "6", "8", "12"],
            correct: "6",
          },
          {
            type: "input",
            question: "احسب حجم مكعب حرفه 5 سم",
            answer: 125,
          },
          {
            type: "multiple",
            question: "كم قاعدة للأسطوانة؟",
            options: ["1", "2", "3", "4"],
            correct: "2",
          },
          {
            type: "input",
            question: "احسب حجم متوازي مستطيلات طوله 8 سم وعرضه 5 سم وارتفاعه 3 سم",
            answer: 120,
          },
          {
            type: "multiple",
            question: "كم وجه للهرم ذو القاعدة المربعة؟",
            options: ["4", "5", "6", "8"],
            correct: "5",
          },
          {
            type: "input",
            question: "كم حرف للمكعب؟",
            answer: 12,
          },
          {
            type: "multiple",
            question: "لإنشاء زاوية 60°، أستخدم:",
            options: ["زاوية قائمة", "بركار", "مسطرة", "منقلة"],
            correct: "منقلة",
          },
          {
            type: "input",
            question: "كم رأس للهرم ذو القاعدة المثلثية؟",
            answer: 4,
          },
          {
            type: "multiple",
            question: "خطان متوازيان:",
            options: ["يتقاطعان", "لا يتقاطعان أبداً", "يتقاطعان بزاوية قائمة", "منحنيان"],
            correct: "لا يتقاطعان أبداً",
          },
          {
            type: "input",
            question: "احسب مساحة دائرة نصف قطرها 3 سم (π ≈ 3.14)",
            answer: 28.26,
          },
        ],
      },
      unit4: {
        fr: [
          {
            type: "input",
            question: "Convertis : 3,5 km = ? m",
            answer: 3500,
          },
          {
            type: "input",
            question: "Convertis : 2 500 g = ? kg",
            answer: 2.5,
          },
          {
            type: "multiple",
            question: "Quelle unité pour mesurer l'aire d'un terrain ?",
            options: ["m", "m²", "m³", "km"],
            correct: "m²",
          },
          {
            type: "input",
            question: "Convertis : 4,2 L = ? mL",
            answer: 4200,
          },
          {
            type: "multiple",
            question: "1 hectare = ?",
            options: ["100 m²", "1 000 m²", "10 000 m²", "100 000 m²"],
            correct: "10 000 m²",
          },
          {
            type: "input",
            question: "Calcule l'aire d'un rectangle de 12,5 m sur 8,4 m",
            answer: 105,
          },
          {
            type: "multiple",
            question: "Le volume se mesure en :",
            options: ["m", "m²", "m³", "kg"],
            correct: "m³",
          },
          {
            type: "input",
            question: "Convertis : 3 h 45 min = ? min",
            answer: 225,
          },
          {
            type: "multiple",
            question: "1 m³ = ? L",
            options: ["10 L", "100 L", "1 000 L", "10 000 L"],
            correct: "1 000 L",
          },
          {
            type: "input",
            question: "Calcule le volume d'un cube de 6 cm d'arête",
            answer: 216,
          },
        ],
        ar: [
          {
            type: "input",
            question: "حول: 3.5 كم = ؟ م",
            answer: 3500,
          },
          {
            type: "input",
            question: "حول: 2500 غ = ؟ كغ",
            answer: 2.5,
          },
          {
            type: "multiple",
            question: "أي وحدة لقياس مساحة الأرض؟",
            options: ["م", "م²", "م³", "كم"],
            correct: "م²",
          },
          {
            type: "input",
            question: "حول: 4.2 ل = ؟ مل",
            answer: 4200,
          },
          {
            type: "multiple",
            question: "1 هكتار = ؟",
            options: ["100 م²", "1000 م²", "10000 م²", "100000 م²"],
            correct: "10000 م²",
          },
          {
            type: "input",
            question: "احسب مساحة مستطيل 12.5 م × 8.4 م",
            answer: 105,
          },
          {
            type: "multiple",
            question: "الحجم يُقاس بـ:",
            options: ["م", "م²", "م³", "كغ"],
            correct: "م³",
          },
          {
            type: "input",
            question: "حول: 3 س 45 د = ؟ د",
            answer: 225,
          },
          {
            type: "multiple",
            question: "1 م³ = ؟ ل",
            options: ["10 ل", "100 ل", "1000 ل", "10000 ل"],
            correct: "1000 ل",
          },
          {
            type: "input",
            question: "احسب حجم مكعب حرفه 6 سم",
            answer: 216,
          },
        ],
      },
      unit5: {
        fr: [
          {
            type: "input",
            question: "Calcule 25% de 80",
            answer: 20,
          },
          {
            type: "multiple",
            question: "Sur une carte au 1/25 000, 4 cm représentent :",
            options: ["100 m", "1 km", "2,5 km", "10 km"],
            correct: "1 km",
          },
          {
            type: "input",
            question: "Une voiture roule à 90 km/h pendant 2h20min. Quelle distance parcourt-elle ?",
            answer: 210,
          },
          {
            type: "multiple",
            question: "Si 3 kg de pommes coûtent 9 euros, combien coûtent 5 kg ?",
            options: ["12 euros", "15 euros", "18 euros", "21 euros"],
            correct: "15 euros",
          },
          {
            type: "input",
            question: "Calcule 15% de 200",
            answer: 30,
          },
          {
            type: "multiple",
            question: "La vitesse moyenne se calcule par :",
            options: ["distance × temps", "distance ÷ temps", "temps ÷ distance", "distance + temps"],
            correct: "distance ÷ temps",
          },
          {
            type: "input",
            question: "Un robinet débite 15 L/min. Combien de temps pour remplir un réservoir de 450 L ?",
            answer: 30,
          },
          {
            type: "multiple",
            question: "50% de 60 = ?",
            options: ["25", "30", "35", "40"],
            correct: "30",
          },
          {
            type: "input",
            question: "Sur une carte au 1/50 000, quelle distance réelle représentent 6 cm ?",
            answer: 3,
          },
          {
            type: "multiple",
            question: "Si 4 ouvriers font un travail en 6 jours, combien de jours pour 3 ouvriers ?",
            options: ["4,5 jours", "6 jours", "8 jours", "12 jours"],
            correct: "8 jours",
          },
        ],
        ar: [
          {
            type: "input",
            question: "احسب 25% من 80",
            answer: 20,
          },
          {
            type: "multiple",
            question: "على خريطة بمقياس 1/25000، 4 سم تمثل:",
            options: ["100 م", "1 كم", "2.5 كم", "10 كم"],
            correct: "1 كم",
          },
          {
            type: "input",
            question: "سيارة تسير بسرعة 90 كم/س لمدة 2س20د. أي مسافة تقطع؟",
            answer: 210,
          },
          {
            type: "multiple",
            question: "إذا كانت 3 كغ تفاح تكلف 9 يورو، كم تكلف 5 كغ؟",
            options: ["12 يورو", "15 يورو", "18 يورو", "21 يورو"],
            correct: "15 يورو",
          },
          {
            type: "input",
            question: "احسب 15% من 200",
            answer: 30,
          },
          {
            type: "multiple",
            question: "السرعة المتوسطة تُحسب بـ:",
            options: ["المسافة × الزمن", "المسافة ÷ الزمن", "الزمن ÷ المسافة", "المسافة + الزمن"],
            correct: "المسافة ÷ الزمن",
          },
          {
            type: "input",
            question: "صنبور يتدفق بـ 15 ل/د. كم وقت لملء خزان 450 ل؟",
            answer: 30,
          },
          {
            type: "multiple",
            question: "50% من 60 = ؟",
            options: ["25", "30", "35", "40"],
            correct: "30",
          },
          {
            type: "input",
            question: "على خريطة بمقياس 1/50000، أي مسافة حقيقية تمثل 6 سم؟",
            answer: 3,
          },
          {
            type: "multiple",
            question: "إذا أنجز 4 عمال عملاً في 6 أيام، كم يوم يحتاج 3 عمال؟",
            options: ["4.5 أيام", "6 أيام", "8 أيام", "12 يوم"],
            correct: "8 أيام",
          },
        ],
      },
      unit6: {
        fr: [
          {
            type: "multiple",
            question: "Dans ce tableau, quelle est la moyenne ? [12, 15, 18, 21]",
            options: ["15", "16,5", "17", "18"],
            correct: "16,5",
          },
          {
            type: "input",
            question: "Calcule la moyenne de : 14, 16, 12, 18, 20",
            answer: 16,
          },
          {
            type: "multiple",
            question: "Dans la série [5, 7, 9, 11, 13], la médiane est :",
            options: ["7", "8", "9", "10"],
            correct: "9",
          },
          {
            type: "input",
            question: "Combien d'élèves ont eu entre 12 et 16 ? [Notes: 10, 12, 14, 15, 16, 18, 20]",
            answer: 4,
          },
          {
            type: "multiple",
            question: "Un graphique en barres sert à :",
            options: [
              "Montrer l'évolution",
              "Comparer des quantités",
              "Montrer des pourcentages",
              "Calculer des moyennes",
            ],
            correct: "Comparer des quantités",
          },
          {
            type: "input",
            question: "Si on lance un dé, quelle est la probabilité d'obtenir un 6 ? (en fraction)",
            answer: "1/6",
            type_answer: "text",
          },
          {
            type: "multiple",
            question:
              "Dans un sac avec 3 billes rouges et 2 billes bleues, la probabilité de tirer une bille rouge est :",
            options: ["2/5", "3/5", "1/2", "2/3"],
            correct: "3/5",
          },
          {
            type: "input",
            question: "Calcule l'étendue de cette série : 8, 12, 15, 20, 25",
            answer: 17,
          },
          {
            type: "multiple",
            question: "Un diagramme circulaire sert à :",
            options: [
              "Montrer l'évolution",
              "Comparer des quantités",
              "Montrer des pourcentages",
              "Calculer des moyennes",
            ],
            correct: "Montrer des pourcentages",
          },
          {
            type: "input",
            question: "Dans une classe de 25 élèves, 15 sont des filles. Quel pourcentage représentent les filles ?",
            answer: 60,
          },
        ],
        ar: [
          {
            type: "multiple",
            question: "في هذا الجدول، ما هو المتوسط؟ [12, 15, 18, 21]",
            options: ["15", "16.5", "17", "18"],
            correct: "16.5",
          },
          {
            type: "input",
            question: "احسب متوسط: 14, 16, 12, 18, 20",
            answer: 16,
          },
          {
            type: "multiple",
            question: "في السلسلة [5, 7, 9, 11, 13]، الوسيط هو:",
            options: ["7", "8", "9", "10"],
            correct: "9",
          },
          {
            type: "input",
            question: "كم طالب حصل على درجة بين 12 و 16؟ [الدرجات: 10, 12, 14, 15, 16, 18, 20]",
            answer: 4,
          },
          {
            type: "multiple",
            question: "الرسم البياني بالأعمدة يُستخدم لـ:",
            options: ["إظهار التطور", "مقارنة الكميات", "إظهار النسب المئوية", "حساب المتوسطات"],
            correct: "مقارنة الكميات",
          },
          {
            type: "input",
            question: "إذا رميت نرداً، ما احتمال الحصول على 6؟ (ككسر)",
            answer: "1/6",
            type_answer: "text",
          },
          {
            type: "multiple",
            question: "في كيس به 3 كرات حمراء و 2 كرات زرقاء، احتمال سحب كرة حمراء هو:",
            options: ["2/5", "3/5", "1/2", "2/3"],
            correct: "3/5",
          },
          {
            type: "input",
            question: "احسب المدى لهذه السلسلة: 8, 12, 15, 20, 25",
            answer: 17,
          },
          {
            type: "multiple",
            question: "الرسم البياني الدائري يُستخدم لـ:",
            options: ["إظهار التطور", "مقارنة الكميات", "إظهار النسب المئوية", "حساب المتوسطات"],
            correct: "إظهار النسب المئوية",
          },
          {
            type: "input",
            question: "في فصل من 25 طالب، 15 بنات. أي نسبة مئوية تمثل البنات؟",
            answer: 60,
          },
        ],
      },
    },
    "6": {
      unit1: {
        fr: [
          {
            type: "input",
            question: "Calcule : (-5) + (+8)",
            answer: 3,
          },
          {
            type: "input",
            question: "Calcule : (-12) - (-7)",
            answer: -5,
          },
          {
            type: "multiple",
            question: "Quel est le résultat de (-3) × (-4) ?",
            options: ["-12", "-7", "7", "12"],
            correct: "12",
          },
          {
            type: "input",
            question: "Calcule : 3² + 2³",
            answer: 17,
          },
          {
            type: "multiple",
            question: "√49 = ?",
            options: ["6", "7", "8", "9"],
            correct: "7",
          },
          {
            type: "input",
            question: "Calcule : (-6) × (+3)",
            answer: -18,
          },
          {
            type: "multiple",
            question: "5³ = ?",
            options: ["15", "25", "125", "625"],
            correct: "125",
          },
          {
            type: "input",
            question: "Calcule : (+15) ÷ (-3)",
            answer: -5,
          },
          {
            type: "multiple",
            question: "√100 = ?",
            options: ["9", "10", "11", "50"],
            correct: "10",
          },
          {
            type: "input",
            question: "Calcule : (-8) + (-5) + (+10)",
            answer: -3,
          },
        ],
        ar: [
          {
            type: "input",
            question: "احسب: (-5) + (+8)",
            answer: 3,
          },
          {
            type: "input",
            question: "احسب: (-12) - (-7)",
            answer: -5,
          },
          {
            type: "multiple",
            question: "ما هو ناتج (-3) × (-4)؟",
            options: ["-12", "-7", "7", "12"],
            correct: "12",
          },
          {
            type: "input",
            question: "احسب: 3² + 2³",
            answer: 17,
          },
          {
            type: "multiple",
            question: "√49 = ؟",
            options: ["6", "7", "8", "9"],
            correct: "7",
          },
          {
            type: "input",
            question: "احسب: (-6) × (+3)",
            answer: -18,
          },
          {
            type: "multiple",
            question: "5³ = ؟",
            options: ["15", "25", "125", "625"],
            correct: "125",
          },
          {
            type: "input",
            question: "احسب: (+15) ÷ (-3)",
            answer: -5,
          },
          {
            type: "multiple",
            question: "√100 = ؟",
            options: ["9", "10", "11", "50"],
            correct: "10",
          },
          {
            type: "input",
            question: "احسب: (-8) + (-5) + (+10)",
            answer: -3,
          },
        ],
      },
      unit2: {
        fr: [
          {
            type: "input",
            question: "Simplifie : 3x + 5x",
            answer: "8x",
            type_answer: "text",
          },
          {
            type: "input",
            question: "Calcule 2x + 3 pour x = 4",
            answer: 11,
          },
          {
            type: "multiple",
            question: "Résous : x + 7 = 12",
            options: ["x = 4", "x = 5", "x = 19", "x = 84"],
            correct: "x = 5",
          },
          {
            type: "input",
            question: "Simplifie : 7a - 3a + 2a",
            answer: "6a",
            type_answer: "text",
          },
          {
            type: "multiple",
            question: "Résous : 2x = 14",
            options: ["x = 6", "x = 7", "x = 12", "x = 28"],
            correct: "x = 7",
          },
          {
            type: "input",
            question: "Développe : 3(x + 4)",
            answer: "3x + 12",
            type_answer: "text",
          },
          {
            type: "multiple",
            question: "Résous : x - 5 = 8",
            options: ["x = 3", "x = 13", "x = -3", "x = 40"],
            correct: "x = 13",
          },
          {
            type: "input",
            question: "Calcule 5x - 2 pour x = 3",
            answer: 13,
          },
          {
            type: "multiple",
            question: "Résous : 3x + 6 = 21",
            options: ["x = 5", "x = 7", "x = 9", "x = 15"],
            correct: "x = 5",
          },
          {
            type: "input",
            question: "Simplifie : 4y + 3 - 2y + 1",
            answer: "2y + 4",
            type_answer: "text",
          },
        ],
        ar: [
          {
            type: "input",
            question: "بسط: 3x + 5x",
            answer: "8x",
            type_answer: "text",
          },
          {
            type: "input",
            question: "احسب 2x + 3 عندما x = 4",
            answer: 11,
          },
          {
            type: "multiple",
            question: "حل: x + 7 = 12",
            options: ["x = 4", "x = 5", "x = 19", "x = 84"],
            correct: "x = 5",
          },
          {
            type: "input",
            question: "بسط: 7a - 3a + 2a",
            answer: "6a",
            type_answer: "text",
          },
          {
            type: "multiple",
            question: "حل: 2x = 14",
            options: ["x = 6", "x = 7", "x = 12", "x = 28"],
            correct: "x = 7",
          },
          {
            type: "input",
            question: "فك الأقواس: 3(x + 4)",
            answer: "3x + 12",
            type_answer: "text",
          },
          {
            type: "multiple",
            question: "حل: x - 5 = 8",
            options: ["x = 3", "x = 13", "x = -3", "x = 40"],
            correct: "x = 13",
          },
          {
            type: "input",
            question: "احسب 5x - 2 عندما x = 3",
            answer: 13,
          },
          {
            type: "multiple",
            question: "حل: 3x + 6 = 21",
            options: ["x = 5", "x = 7", "x = 9", "x = 15"],
            correct: "x = 5",
          },
          {
            type: "input",
            question: "بسط: 4y + 3 - 2y + 1",
            answer: "2y + 4",
            type_answer: "text",
          },
        ],
      },
      unit3: {
        fr: [
          {
            type: "input",
            question: "Calcule la circonférence d'un cercle de rayon 5 cm (π ≈ 3,14)",
            answer: 31.4,
          },
          {
            type: "multiple",
            question: "Dans un cercle, un angle au centre qui intercepte un arc de 60° mesure :",
            options: ["30°", "60°", "90°", "120°"],
            correct: "60°",
          },
          {
            type: "input",
            question: "Calcule l'aire d'un disque de rayon 4 cm (π ≈ 3,14)",
            answer: 50.24,
          },
          {
            type: "multiple",
            question: "Un angle inscrit dans un demi-cercle mesure :",
            options: ["45°", "60°", "90°", "180°"],
            correct: "90°",
          },
          {
            type: "input",
            question:
              "Construis un triangle ABC avec AB = 6 cm, AC = 8 cm et BC = 10 cm. Quel type de triangle est-ce ?",
            answer: "rectangle",
            type_answer: "text",
          },
          {
            type: "multiple",
            question: "La somme des angles d'un triangle est :",
            options: ["90°", "180°", "270°", "360°"],
            correct: "180°",
          },
          {
            type: "input",
            question: "Dans un triangle rectangle, si un angle mesure 35°, l'autre angle aigu mesure ?",
            answer: 55,
          },
          {
            type: "multiple",
            question: "Un polygone régulier à 6 côtés s'appelle :",
            options: ["Pentagone", "Hexagone", "Heptagone", "Octogone"],
            correct: "Hexagone",
          },
          {
            type: "input",
            question: "Calcule le périmètre d'un hexagone régulier de côté 7 cm",
            answer: 42,
          },
          {
            type: "multiple",
            question: "Deux angles complémentaires ont pour somme :",
            options: ["90°", "180°", "270°", "360°"],
            correct: "90°",
          },
        ],
        ar: [
          {
            type: "input",
            question: "احسب محيط دائرة نصف قطرها 5 سم (π ≈ 3.14)",
            answer: 31.4,
          },
          {
            type: "multiple",
            question: "في الدائرة، زاوية مركزية تحصر قوساً 60° تقيس:",
            options: ["30°", "60°", "90°", "120°"],
            correct: "60°",
          },
          {
            type: "input",
            question: "احسب مساحة قرص نصف قطره 4 سم (π ≈ 3.14)",
            answer: 50.24,
          },
          {
            type: "multiple",
            question: "زاوية محيطية في نصف دائرة تقيس:",
            options: ["45°", "60°", "90°", "180°"],
            correct: "90°",
          },
          {
            type: "input",
            question: "أنشئ مثلث ABC حيث AB = 6 سم، AC = 8 سم و BC = 10 سم. أي نوع مثلث هذا؟",
            answer: "قائم",
            type_answer: "text",
          },
          {
            type: "multiple",
            question: "مجموع زوايا المثلث هو:",
            options: ["90°", "180°", "270°", "360°"],
            correct: "180°",
          },
          {
            type: "input",
            question: "في مثلث قائم، إذا كانت زاوية تقيس 35°، فالزاوية الحادة الأخرى تقيس؟",
            answer: 55,
          },
          {
            type: "multiple",
            question: "مضلع منتظم له 6 أضلاع يُسمى:",
            options: ["خماسي", "سداسي", "سباعي", "ثماني"],
            correct: "سداسي",
          },
          {
            type: "input",
            question: "احسب محيط سداسي منتظم ضلعه 7 سم",
            answer: 42,
          },
          {
            type: "multiple",
            question: "زاويتان متتامتان مجموعهما:",
            options: ["90°", "180°", "270°", "360°"],
            correct: "90°",
          },
        ],
      },
      unit4: {
        fr: [
          {
            type: "input",
            question: "Si y = 2x + 3, calcule y pour x = 5",
            answer: 13,
          },
          {
            type: "multiple",
            question: "Une fonction linéaire a pour forme :",
            options: ["y = ax + b", "y = ax", "y = a/x", "y = ax²"],
            correct: "y = ax",
          },
          {
            type: "input",
            question: "Dans la fonction y = 3x - 2, quel est le coefficient directeur ?",
            answer: 3,
          },
          {
            type: "multiple",
            question: "Le graphique d'une fonction affine est :",
            options: ["Une courbe", "Une droite", "Un cercle", "Une parabole"],
            correct: "Une droite",
          },
          {
            type: "input",
            question: "Si f(x) = 4x + 1, calcule f(3)",
            answer: 13,
          },
          {
            type: "multiple",
            question: "Dans y = -2x + 5, l'ordonnée à l'origine est :",
            options: ["-2", "2", "5", "-5"],
            correct: "5",
          },
          {
            type: "input",
            question: "Complète le tableau de proportionnalité : x: 2, 4, 6 ; y: 6, ?, 18",
            answer: 12,
          },
          {
            type: "multiple",
            question: "Si deux grandeurs sont proportionnelles, leur graphique est :",
            options: ["Une courbe", "Une droite passant par l'origine", "Un cercle", "Une parabole"],
            correct: "Une droite passant par l'origine",
          },
          {
            type: "input",
            question: "Dans une fonction linéaire y = ax, si x = 4 et y = 12, alors a = ?",
            answer: 3,
          },
          {
            type: "multiple",
            question: "Une fonction affine y = ax + b passe par l'origine si :",
            options: ["a = 0", "b = 0", "a = b", "a = -b"],
            correct: "b = 0",
          },
        ],
        ar: [
          {
            type: "input",
            question: "إذا كان y = 2x + 3، احسب y عندما x = 5",
            answer: 13,
          },
          {
            type: "multiple",
            question: "الدالة الخطية لها الشكل:",
            options: ["y = ax + b", "y = ax", "y = a/x", "y = ax²"],
            correct: "y = ax",
          },
          {
            type: "input",
            question: "في الدالة y = 3x - 2، ما هو المعامل التوجيهي؟",
            answer: 3,
          },
          {
            type: "multiple",
            question: "الرسم البياني للدالة التآلفية هو:",
            options: ["منحنى", "خط مستقيم", "دائرة", "قطع مكافئ"],
            correct: "خط مستقيم",
          },
          {
            type: "input",
            question: "إذا كان f(x) = 4x + 1، احسب f(3)",
            answer: 13,
          },
          {
            type: "multiple",
            question: "في y = -2x + 5، الإحداثي عند الأصل هو:",
            options: ["-2", "2", "5", "-5"],
            correct: "5",
          },
          {
            type: "input",
            question: "أكمل جدول التناسب: x: 2, 4, 6 ; y: 6, ?, 18",
            answer: 12,
          },
          {
            type: "multiple",
            question: "إذا كان مقداران متناسبان، فرسمهما البياني هو:",
            options: ["منحنى", "خط مستقيم يمر بالأصل", "دائرة", "قطع مكافئ"],
            correct: "خط مستقيم يمر بالأصل",
          },
          {
            type: "input",
            question: "في دالة خطية y = ax، إذا كان x = 4 و y = 12، فإن a = ؟",
            answer: 3,
          },
          {
            type: "multiple",
            question: "دالة تآلفية y = ax + b تمر بالأصل إذا كان:",
            options: ["a = 0", "b = 0", "a = b", "a = -b"],
            correct: "b = 0",
          },
        ],
      },
      unit5: {
        fr: [
          {
            type: "input",
            question: "Calcule l'aire d'un rectangle de longueur 12,5 cm et largeur 8,4 cm",
            answer: 105,
          },
          {
            type: "input",
            question: "Calcule le volume d'un cylindre de rayon 3 cm et hauteur 10 cm (π ≈ 3,14)",
            answer: 282.6,
          },
          {
            type: "multiple",
            question: "La formule du volume d'une sphère est :",
            options: ["4πr²", "(4/3)πr³", "πr²h", "2πr"],
            correct: "(4/3)πr³",
          },
          {
            type: "input",
            question: "Calcule l'aire d'un triangle de base 15 cm et hauteur 8 cm",
            answer: 60,
          },
          {
            type: "multiple",
            question: "L'aire d'un parallélogramme se calcule par :",
            options: ["base × hauteur", "(base × hauteur) ÷ 2", "2 × (longueur + largeur)", "côté²"],
            correct: "base × hauteur",
          },
          {
            type: "input",
            question: "Calcule le volume d'un cône de rayon 4 cm et hauteur 9 cm (π ≈ 3,14)",
            answer: 150.72,
          },
          {
            type: "multiple",
            question: "L'aire d'un trapèze se calcule par :",
            options: ["(B + b) × h", "((B + b) × h) ÷ 2", "B × b × h", "2 × (B + b + h)"],
            correct: "((B + b) × h) ÷ 2",
          },
          {
            type: "input",
            question: "Calcule l'aire d'un losange de diagonales 12 cm et 8 cm",
            answer: 48,
          },
          {
            type: "multiple",
            question: "Le volume d'un prisme se calcule par :",
            options: ["Aire de base × hauteur", "Périmètre × hauteur", "Aire totale ÷ 2", "Diagonale × hauteur"],
            correct: "Aire de base × hauteur",
          },
          {
            type: "input",
            question: "Calcule le volume d'une pyramide de base carrée (côté 6 cm) et hauteur 8 cm",
            answer: 96,
          },
        ],
        ar: [
          {
            type: "input",
            question: "احسب مساحة مستطيل طوله 12.5 سم وعرضه 8.4 سم",
            answer: 105,
          },
          {
            type: "input",
            question: "احسب حجم أسطوانة نصف قطرها 3 سم وارتفاعها 10 سم (π ≈ 3.14)",
            answer: 282.6,
          },
          {
            type: "multiple",
            question: "قانون حجم الكرة هو:",
            options: ["4πr²", "(4/3)πr³", "πr²h", "2πr"],
            correct: "(4/3)πr³",
          },
          {
            type: "input",
            question: "احسب مساحة مثلث قاعدته 15 سم وارتفاعه 8 سم",
            answer: 60,
          },
          {
            type: "multiple",
            question: "مساحة متوازي الأضلاع تُحسب بـ:",
            options: ["القاعدة × الارتفاع", "(القاعدة × الارتفاع) ÷ 2", "2 × (الطول + العرض)", "الضلع²"],
            correct: "القاعدة × الارتفاع",
          },
          {
            type: "input",
            question: "احسب حجم مخروط نصف قطره 4 سم وارتفاعه 9 سم (π ≈ 3.14)",
            answer: 150.72,
          },
          {
            type: "multiple",
            question: "مساحة شبه المنحرف تُحسب بـ:",
            options: ["(B + b) × h", "((B + b) × h) ÷ 2", "B × b × h", "2 × (B + b + h)"],
            correct: "((B + b) × h) ÷ 2",
          },
          {
            type: "input",
            question: "احسب مساحة معين قطراه 12 سم و 8 سم",
            answer: 48,
          },
          {
            type: "multiple",
            question: "حجم المنشور يُحسب بـ:",
            options: ["مساحة القاعدة × الارتفاع", "المحيط × الارتفاع", "المساحة الكلية ÷ 2", "القطر × الارتفاع"],
            correct: "مساحة القاعدة × الارتفاع",
          },
          {
            type: "input",
            question: "احسب حجم هرم قاعدته مربعة (الضلع 6 سم) وارتفاعه 8 سم",
            answer: 96,
          },
        ],
      },
      unit6: {
        fr: [
          {
            type: "input",
            question: "Calcule la moyenne de cette série : 12, 15, 18, 20, 25",
            answer: 18,
          },
          {
            type: "multiple",
            question: "Dans la série [8, 10, 12, 14, 16], la médiane est :",
            options: ["10", "11", "12", "13"],
            correct: "12",
          },
          {
            type: "input",
            question: "Calcule l'étendue de : 5, 12, 8, 20, 15, 3",
            answer: 17,
          },
          {
            type: "multiple",
            question: "La probabilité d'obtenir pile en lançant une pièce est :",
            options: ["0", "1/4", "1/2", "1"],
            correct: "1/2",
          },
          {
            type: "input",
            question:
              "Dans un sac avec 5 billes rouges, 3 billes bleues et 2 billes vertes, quelle est la probabilité de tirer une bille rouge ? (en fraction)",
            answer: "5/10",
            type_answer: "text",
          },
          {
            type: "multiple",
            question: "Un événement certain a une probabilité de :",
            options: ["0", "0,5", "1", "2"],
            correct: "1",
          },
          {
            type: "input",
            question: "Si on lance un dé 60 fois, combien de fois peut-on s'attendre à obtenir un 6 ?",
            answer: 10,
          },
          {
            type: "multiple",
            question: "La somme de toutes les probabilités d'une expérience aléatoire est :",
            options: ["0", "0,5", "1", "Variable"],
            correct: "1",
          },
          {
            type: "input",
            question:
              "Dans une classe de 30 élèves, 18 sont des filles. Quelle est la probabilité qu'un élève choisi au hasard soit une fille ? (en décimal)",
            answer: 0.6,
          },
          {
            type: "multiple",
            question: "Un événement impossible a une probabilité de :",
            options: ["0", "0,5", "1", "-1"],
            correct: "0",
          },
        ],
        ar: [
          {
            type: "input",
            question: "احسب متوسط هذه السلسلة: 12, 15, 18, 20, 25",
            answer: 18,
          },
          {
            type: "multiple",
            question: "في السلسلة [8, 10, 12, 14, 16]، الوسيط هو:",
            options: ["10", "11", "12", "13"],
            correct: "12",
          },
          {
            type: "input",
            question: "احسب المدى لـ: 5, 12, 8, 20, 15, 3",
            answer: 17,
          },
          {
            type: "multiple",
            question: "احتمال الحصول على وجه عند رمي عملة هو:",
            options: ["0", "1/4", "1/2", "1"],
            correct: "1/2",
          },
          {
            type: "input",
            question: "في كيس به 5 كرات حمراء و 3 كرات زرقاء و 2 كرات خضراء، ما احتمال سحب كرة حمراء؟ (ككسر)",
            answer: "5/10",
            type_answer: "text",
          },
          {
            type: "multiple",
            question: "حدث مؤكد له احتمال:",
            options: ["0", "0.5", "1", "2"],
            correct: "1",
          },
          {
            type: "input",
            question: "إذا رميت نرداً 60 مرة، كم مرة يمكن توقع الحصول على 6؟",
            answer: 10,
          },
          {
            type: "multiple",
            question: "مجموع جميع احتماليات تجربة عشوائية هو:",
            options: ["0", "0.5", "1", "متغير"],
            correct: "1",
          },
          {
            type: "input",
            question: "في فصل من 30 طالب، 18 بنات. ما احتمال أن يكون طالب مختار عشوائياً بنت؟ (كعدد عشري)",
            answer: 0.6,
          },
          {
            type: "multiple",
            question: "حدث مستحيل له احتمال:",
            options: ["0", "0.5", "1", "-1"],
            correct: "0",
          },
        ],
      },
    },
  }

  const generateQuestions = () => {
    const gradeExercises = exercisesByUnit[student.grade as keyof typeof exercisesByUnit]
    if (gradeExercises && gradeExercises[unitId as keyof typeof gradeExercises]) {
      const unitExercises = gradeExercises[unitId as keyof typeof gradeExercises]
      if (unitExercises[student.language]) {
        setQuestions(unitExercises[student.language])
      }
    }
  }

  useEffect(() => {
    generateQuestions()
  }, [student.grade, student.language, unitId])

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
      
      // Sauvegarder le résultat dans la base de données
      const result = {
        gameType: `Exercices ${unitId}`,
        score,
        maxScore: questions.length,
      };
      
      // Sauvegarder en base de données
      studentDB.addResult(student.id, result);
      
      // Appeler la fonction de callback
      onComplete(result)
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
    return <div>Chargement des exercices...</div>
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
      {/* Interface Caméra de Surveillance */}
      {cameraActive && (
        <Card className="bg-red-50 border-red-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Camera className="w-5 h-5 text-red-600" />
                <span className="text-red-700 font-medium">Surveillance activée</span>
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
              </div>
              <div className="text-xs text-red-600">
                Caméra active pour assurer l'intégrité de l'exercice
              </div>
            </div>
            {/* Vidéo caméra - visible dans un petit cadre en coin */}
            <video
              ref={videoRef}
              autoPlay
              muted
              className="fixed top-4 right-4 z-50 border-2 border-red-500 rounded-lg shadow-lg"
              style={{ width: '120px', height: '90px' }}
            />
          </CardContent>
        </Card>
      )}

      {/* Header */}
      <Card className="bg-gradient-to-r from-blue-500 to-green-600 text-white">
        <CardContent className="p-6">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold mb-2 flex items-center">
                <BookOpen className="w-8 h-8 mr-3" />
                {t.title} - {unitId.toUpperCase()}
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
