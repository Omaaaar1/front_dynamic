"use client"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Star, Trophy, Brain, RefreshCw, Timer, Camera, CameraOff } from "lucide-react"
import studentDB from "../database.js"

interface Student {
  id: string
  firstName: string
  lastName: string
  grade: string
  language: "fr" | "ar"
}

interface UnitQuizProps {
  student: Student
  unitId: string
  onComplete: (result: { gameType: string; score: number; maxScore: number }) => void
}

export default function UnitQuiz({ student, unitId, onComplete }: UnitQuizProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [gameComplete, setGameComplete] = useState(false)
  const [questions, setQuestions] = useState<any[]>([])
  const [timeLeft, setTimeLeft] = useState(20) // 20 secondes par question
  const [timerActive, setTimerActive] = useState(true)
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
      console.log("Caméra activée pour surveillance du quiz")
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

  // Activer la caméra au démarrage du quiz - OBLIGATOIRE
  useEffect(() => {
    activateCamera()
    
    // La caméra reste active pendant toute la durée du quiz
    // Pas de nettoyage pour empêcher la fermeture
  }, [])

  const translations = {
    fr: {
      title: "Quiz Rapide",
      question: "Question",
      of: "sur",
      score: "Score",
      timeLeft: "Temps restant",
      seconds: "s",
      correct: "Correct !",
      incorrect: "Incorrect !",
      timeUp: "Temps écoulé !",
      next: "Suivant",
      finish: "Terminer",
      gameComplete: "Quiz terminé !",
      finalScore: "Score final",
      playAgain: "Recommencer",
      wellDone: "Bien joué !",
    },
    ar: {
      title: "اختبار سريع",
      question: "السؤال",
      of: "من",
      score: "النتيجة",
      timeLeft: "الوقت المتبقي",
      seconds: "ث",
      correct: "صحيح!",
      incorrect: "خطأ!",
      timeUp: "انتهى الوقت!",
      next: "التالي",
      finish: "إنهاء",
      gameComplete: "انتهى الاختبار!",
      finalScore: "النتيجة النهائية",
      playAgain: "ابدأ من جديد",
      wellDone: "أحسنت!",
    },
  }

  const t = translations[student.language]

  // Base de données complète des quiz
  const quizByUnit = {
    "1": {
      unit1: {
        fr: [
          {
            question: "Combien ? 🐱🐱🐱",
            options: ["2", "3", "4", "5"],
            correct: "3",
          },
          {
            question: "Quel nombre vient après 5 ?",
            options: ["4", "6", "7", "8"],
            correct: "6",
          },
          {
            question: "Combien ? 🐦🐦",
            options: ["1", "2", "3", "4"],
            correct: "2",
          },
          {
            question: "Le plus grand nombre ?",
            options: ["3", "7", "5", "2"],
            correct: "7",
          },
          {
            question: "Combien ? 🐠🐠🐠🐠",
            options: ["3", "4", "5", "6"],
            correct: "4",
          },
          {
            question: "Quel nombre vient avant 8 ?",
            options: ["6", "7", "9", "10"],
            correct: "7",
          },
          {
            question: "Combien ? 🦋",
            options: ["0", "1", "2", "3"],
            correct: "1",
          },
          {
            question: "Le plus petit nombre ?",
            options: ["9", "3", "6", "1"],
            correct: "1",
          },
          {
            question: "Combien ? 🐝🐝🐝🐝🐝",
            options: ["4", "5", "6", "7"],
            correct: "5",
          },
          {
            question: "Quel nombre entre 8 et 10 ?",
            options: ["7", "9", "11", "12"],
            correct: "9",
          },
        ],
        ar: [
          {
            question: "كم؟ 🐱🐱🐱",
            options: ["2", "3", "4", "5"],
            correct: "3",
          },
          {
            question: "أي رقم يأتي بعد 5؟",
            options: ["4", "6", "7", "8"],
            correct: "6",
          },
          {
            question: "كم؟ 🐦🐦",
            options: ["1", "2", "3", "4"],
            correct: "2",
          },
          {
            question: "أكبر رقم؟",
            options: ["3", "7", "5", "2"],
            correct: "7",
          },
          {
            question: "كم؟ 🐠🐠🐠🐠",
            options: ["3", "4", "5", "6"],
            correct: "4",
          },
          {
            question: "أي رقم يأتي قبل 8؟",
            options: ["6", "7", "9", "10"],
            correct: "7",
          },
          {
            question: "كم؟ 🦋",
            options: ["0", "1", "2", "3"],
            correct: "1",
          },
          {
            question: "أصغر رقم؟",
            options: ["9", "3", "6", "1"],
            correct: "1",
          },
          {
            question: "كم؟ 🐝🐝🐝🐝🐝",
            options: ["4", "5", "6", "7"],
            correct: "5",
          },
          {
            question: "أي رقم بين 8 و 10؟",
            options: ["7", "9", "11", "12"],
            correct: "9",
          },
        ],
      },
      unit2: {
        fr: [
          {
            question: "2 + 1 = ?",
            options: ["2", "3", "4", "1"],
            correct: "3",
          },
          {
            question: "5 - 2 = ?",
            options: ["2", "3", "4", "7"],
            correct: "3",
          },
          {
            question: "1 + 1 = ?",
            options: ["1", "2", "3", "0"],
            correct: "2",
          },
          {
            question: "4 - 1 = ?",
            options: ["2", "3", "4", "5"],
            correct: "3",
          },
          {
            question: "3 + 2 = ?",
            options: ["4", "5", "6", "1"],
            correct: "5",
          },
          {
            question: "6 - 3 = ?",
            options: ["2", "3", "4", "9"],
            correct: "3",
          },
          {
            question: "2 + 3 = ?",
            options: ["4", "5", "6", "1"],
            correct: "5",
          },
          {
            question: "7 - 4 = ?",
            options: ["2", "3", "4", "11"],
            correct: "3",
          },
          {
            question: "4 + 1 = ?",
            options: ["4", "5", "6", "3"],
            correct: "5",
          },
          {
            question: "8 - 5 = ?",
            options: ["2", "3", "4", "13"],
            correct: "3",
          },
        ],
        ar: [
          {
            question: "2 + 1 = ؟",
            options: ["2", "3", "4", "1"],
            correct: "3",
          },
          {
            question: "5 - 2 = ؟",
            options: ["2", "3", "4", "7"],
            correct: "3",
          },
          {
            question: "1 + 1 = ؟",
            options: ["1", "2", "3", "0"],
            correct: "2",
          },
          {
            question: "4 - 1 = ؟",
            options: ["2", "3", "4", "5"],
            correct: "3",
          },
          {
            question: "3 + 2 = ؟",
            options: ["4", "5", "6", "1"],
            correct: "5",
          },
          {
            question: "6 - 3 = ؟",
            options: ["2", "3", "4", "9"],
            correct: "3",
          },
          {
            question: "2 + 3 = ؟",
            options: ["4", "5", "6", "1"],
            correct: "5",
          },
          {
            question: "7 - 4 = ؟",
            options: ["2", "3", "4", "11"],
            correct: "3",
          },
          {
            question: "4 + 1 = ؟",
            options: ["4", "5", "6", "3"],
            correct: "5",
          },
          {
            question: "8 - 5 = ؟",
            options: ["2", "3", "4", "13"],
            correct: "3",
          },
        ],
      },
      unit3: {
        fr: [
          {
            question: "Combien de côtés a un triangle ?",
            options: ["2", "3", "4", "5"],
            correct: "3",
          },
          {
            question: "Quelle forme est ronde ?",
            options: ["Triangle", "Carré", "Cercle", "Rectangle"],
            correct: "Cercle",
          },
          {
            question: "Combien de côtés a un carré ?",
            options: ["2", "3", "4", "5"],
            correct: "4",
          },
          {
            question: "Quelle forme a 4 côtés égaux ?",
            options: ["Triangle", "Carré", "Cercle", "Rectangle"],
            correct: "Carré",
          },
          {
            question: "Combien de coins a un triangle ?",
            options: ["2", "3", "4", "5"],
            correct: "3",
          },
          {
            question: "Quelle forme n'a pas de côtés ?",
            options: ["Triangle", "Carré", "Cercle", "Rectangle"],
            correct: "Cercle",
          },
          {
            question: "Un rectangle a combien de côtés ?",
            options: ["2", "3", "4", "5"],
            correct: "4",
          },
          {
            question: "Combien de coins a un cercle ?",
            options: ["0", "1", "2", "3"],
            correct: "0",
          },
          {
            question: "Un carré a tous ses côtés... ?",
            options: ["Différents", "Égaux", "Longs", "Courts"],
            correct: "Égaux",
          },
          {
            question: "Combien de coins a un carré ?",
            options: ["2", "3", "4", "5"],
            correct: "4",
          },
        ],
        ar: [
          {
            question: "كم ضلع للمثلث؟",
            options: ["2", "3", "4", "5"],
            correct: "3",
          },
          {
            question: "أي شكل مستدير؟",
            options: ["مثلث", "مربع", "دائرة", "مستطيل"],
            correct: "دائرة",
          },
          {
            question: "كم ضلع للمربع؟",
            options: ["2", "3", "4", "5"],
            correct: "4",
          },
          {
            question: "أي شكل له 4 أضلاع متساوية؟",
            options: ["مثلث", "مربع", "دائرة", "مستطيل"],
            correct: "مربع",
          },
          {
            question: "كم زاوية للمثلث؟",
            options: ["2", "3", "4", "5"],
            correct: "3",
          },
          {
            question: "أي شكل ليس له أضلاع؟",
            options: ["مثلث", "مربع", "دائرة", "مستطيل"],
            correct: "دائرة",
          },
          {
            question: "المستطيل له كم ضلع؟",
            options: ["2", "3", "4", "5"],
            correct: "4",
          },
          {
            question: "كم زاوية للدائرة؟",
            options: ["0", "1", "2", "3"],
            correct: "0",
          },
          {
            question: "المربع له جميع أضلاعه...؟",
            options: ["مختلفة", "متساوية", "طويلة", "قصيرة"],
            correct: "متساوية",
          },
          {
            question: "كم زاوية للمربع؟",
            options: ["2", "3", "4", "5"],
            correct: "4",
          },
        ],
      },
      unit4: {
        fr: [
          {
            question: "Quel animal est plus grand ? 🐘 ou 🐭",
            options: ["Éléphant", "Souris", "Égaux", "Ne sais pas"],
            correct: "Éléphant",
          },
          {
            question: "Combien de pattes a un chat ?",
            options: ["2", "4", "6", "8"],
            correct: "4",
          },
          {
            question: "Quel animal est plus petit ? 🦒 ou 🐰",
            options: ["Girafe", "Lapin", "Égaux", "Ne sais pas"],
            correct: "Lapin",
          },
          {
            question: "Combien d'yeux a un chien ?",
            options: ["1", "2", "3", "4"],
            correct: "2",
          },
          {
            question: "Quel objet est plus lourd ?",
            options: ["Plume", "Pierre", "Feuille", "Bulle"],
            correct: "Pierre",
          },
          {
            question: "Combien d'oreilles a un lapin ?",
            options: ["1", "2", "3", "4"],
            correct: "2",
          },
          {
            question: "Quelle ligne est plus longue ? __ ou ____",
            options: ["La première", "La deuxième", "Égales", "Ne sais pas"],
            correct: "La deuxième",
          },
          {
            question: "Quel récipient contient plus d'eau ?",
            options: ["Verre", "Seau", "Cuillère", "Bouchon"],
            correct: "Seau",
          },
          {
            question: "Quel animal a une queue ? 🐱 ou 🐸",
            options: ["Chat", "Grenouille", "Les deux", "Aucun"],
            correct: "Chat",
          },
          {
            question: "Quelle tour est plus haute ? ▌ ou █",
            options: ["La première", "La deuxième", "Égales", "Ne sais pas"],
            correct: "La deuxième",
          },
        ],
        ar: [
          {
            question: "أي حيوان أكبر؟ 🐘 أم 🐭",
            options: ["فيل", "فأر", "متساويان", "لا أعرف"],
            correct: "فيل",
          },
          {
            question: "كم رجل للقطة؟",
            options: ["2", "4", "6", "8"],
            correct: "4",
          },
          {
            question: "أي حيوان أصغر؟ 🦒 أم 🐰",
            options: ["زرافة", "أرنب", "متساويان", "لا أعرف"],
            correct: "أرنب",
          },
          {
            question: "كم عين للكلب؟",
            options: ["1", "2", "3", "4"],
            correct: "2",
          },
          {
            question: "أي شيء أثقل؟",
            options: ["ريشة", "حجر", "ورقة", "فقاعة"],
            correct: "حجر",
          },
          {
            question: "كم أذن للأرنب؟",
            options: ["1", "2", "3", "4"],
            correct: "2",
          },
          {
            question: "أي خط أطول؟ __ أم ____",
            options: ["الأول", "الثاني", "متساويان", "لا أعرف"],
            correct: "الثاني",
          },
          {
            question: "أي إناء يحتوي على ماء أكثر؟",
            options: ["كوب", "دلو", "ملعقة", "غطاء"],
            correct: "دلو",
          },
          {
            question: "أي حيوان له ذيل؟ 🐱 أم 🐸",
            options: ["قطة", "ضفدع", "الاثنان", "لا أحد"],
            correct: "قطة",
          },
          {
            question: "أي برج أعلى؟ ▌ أم █",
            options: ["الأول", "الثاني", "متساويان", "لا أعرف"],
            correct: "الثاني",
          },
        ],
      },
      unit5: {
        fr: [
          {
            question: "Marie a 15 billes, donne 7. Reste ?",
            options: ["6", "7", "8", "9"],
            correct: "8",
          },
          {
            question: "23 pommes + 18 poires = ? fruits",
            options: ["39", "40", "41", "42"],
            correct: "41",
          },
          {
            question: "50€ - livre 12€ = ?",
            options: ["36€", "37€", "38€", "39€"],
            correct: "38€",
          },
          {
            question: "24 chocolats - 9 mangés = ?",
            options: ["13", "14", "15", "16"],
            correct: "15",
          },
          {
            question: "16 cartes lundi + 25 mardi = ?",
            options: ["39", "40", "41", "42"],
            correct: "41",
          },
          {
            question: "35 poules - 18 vendues = ?",
            options: ["15", "16", "17", "18"],
            correct: "17",
          },
          {
            question: "14 filles + 12 garçons = ? élèves",
            options: ["24", "25", "26", "27"],
            correct: "26",
          },
          {
            question: "42 autocollants - 15 collés = ?",
            options: ["25", "26", "27", "28"],
            correct: "27",
          },
          {
            question: "28 œufs - 12 utilisés = ?",
            options: ["14", "15", "16", "17"],
            correct: "16",
          },
          {
            question: "19 oiseaux - 8 envolés = ?",
            options: ["9", "10", "11", "12"],
            correct: "11",
          },
        ],
        ar: [
          {
            question: "مريم لديها 15 كرة، أعطت 7. بقي؟",
            options: ["6", "7", "8", "9"],
            correct: "8",
          },
          {
            question: "23 تفاحة + 18 إجاصة = ؟ فاكهة",
            options: ["39", "40", "41", "42"],
            correct: "41",
          },
          {
            question: "50€ - كتاب 12€ = ؟",
            options: ["36€", "37€", "38€", "39€"],
            correct: "38€",
          },
          {
            question: "24 شوكولاتة - 9 مأكولة = ؟",
            options: ["13", "14", "15", "16"],
            correct: "15",
          },
          {
            question: "16 بطاقة الاثنين + 25 الثلاثاء = ؟",
            options: ["39", "40", "41", "42"],
            correct: "41",
          },
          {
            question: "35 دجاجة - 18 مباعة = ؟",
            options: ["15", "16", "17", "18"],
            correct: "17",
          },
          {
            question: "14 بنت + 12 ولد = ؟ طالب",
            options: ["24", "25", "26", "27"],
            correct: "26",
          },
          {
            question: "42 ملصق - 15 ملصق = ؟",
            options: ["25", "26", "27", "28"],
            correct: "27",
          },
          {
            question: "28 بيضة - 12 مستعملة = ؟",
            options: ["14", "15", "16", "17"],
            correct: "16",
          },
          {
            question: "19 طائر - 8 طار = ؟",
            options: ["9", "10", "11", "12"],
            correct: "11",
          },
        ],
      },
    },
    "2": {
      unit1: {
        fr: [
          {
            question: "Quel est le plus grand ? 45 ou 54",
            options: ["45", "54", "Égaux", "Ne sais pas"],
            correct: "54",
          },
          {
            question: "25 + 30 = ?",
            options: ["50", "55", "60", "65"],
            correct: "55",
          },
          {
            question: "Combien de dizaines dans 80 ?",
            options: ["6", "7", "8", "9"],
            correct: "8",
          },
          {
            question: "67 - 25 = ?",
            options: ["40", "42", "44", "46"],
            correct: "42",
          },
          {
            question: "Quel nombre entre 40 et 50 ?",
            options: ["39", "45", "51", "35"],
            correct: "45",
          },
          {
            question: "48 + 27 = ?",
            options: ["70", "75", "80", "85"],
            correct: "75",
          },
          {
            question: "Combien d'unités dans 94 ?",
            options: ["9", "4", "94", "49"],
            correct: "4",
          },
          {
            question: "Le plus petit : 23, 32, 12",
            options: ["23", "32", "12", "Égaux"],
            correct: "12",
          },
          {
            question: "70 + ? = 73",
            options: ["1", "2", "3", "4"],
            correct: "3",
          },
          {
            question: "Avant 100 ?",
            options: ["98", "99", "101", "102"],
            correct: "99",
          },
        ],
        ar: [
          {
            question: "أيهما أكبر؟ 45 أم 54",
            options: ["45", "54", "متساويان", "لا أعرف"],
            correct: "54",
          },
          {
            question: "25 + 30 = ؟",
            options: ["50", "55", "60", "65"],
            correct: "55",
          },
          {
            question: "كم عشرة في 80؟",
            options: ["6", "7", "8", "9"],
            correct: "8",
          },
          {
            question: "67 - 25 = ؟",
            options: ["40", "42", "44", "46"],
            correct: "42",
          },
          {
            question: "أي رقم بين 40 و 50؟",
            options: ["39", "45", "51", "35"],
            correct: "45",
          },
          {
            question: "48 + 27 = ؟",
            options: ["70", "75", "80", "85"],
            correct: "75",
          },
          {
            question: "كم وحدة في 94؟",
            options: ["9", "4", "94", "49"],
            correct: "4",
          },
          {
            question: "الأصغر: 23, 32, 12",
            options: ["23", "32", "12", "متساوية"],
            correct: "12",
          },
          {
            question: "70 + ؟ = 73",
            options: ["1", "2", "3", "4"],
            correct: "3",
          },
          {
            question: "قبل 100؟",
            options: ["98", "99", "101", "102"],
            correct: "99",
          },
        ],
      },
      unit2: {
        fr: [
          {
            question: "34 + 28 = ?",
            options: ["60", "62", "64", "66"],
            correct: "62",
          },
          {
            question: "56 - 19 = ?",
            options: ["35", "37", "39", "41"],
            correct: "37",
          },
          {
            question: "73 + 18 = ?",
            options: ["89", "91", "93", "95"],
            correct: "91",
          },
          {
            question: "85 - 37 = ?",
            options: ["46", "48", "50", "52"],
            correct: "48",
          },
          {
            question: "29 + 35 = ?",
            options: ["62", "64", "66", "68"],
            correct: "64",
          },
          {
            question: "92 - 46 = ?",
            options: ["44", "46", "48", "50"],
            correct: "46",
          },
          {
            question: "66 + 17 = ?",
            options: ["81", "83", "85", "87"],
            correct: "83",
          },
          {
            question: "Pour vérifier 58 - 29 = 29 ?",
            options: ["29 + 29", "58 - 29", "58 + 29", "29 - 58"],
            correct: "29 + 29",
          },
          {
            question: "47 + 25 peut se faire ?",
            options: ["40 + 20 + 7 + 5", "47 + 20 + 5", "50 + 25 - 3", "Toutes"],
            correct: "Toutes",
          },
          {
            question: "64 - 28 = ?",
            options: ["34", "36", "38", "40"],
            correct: "36",
          },
        ],
        ar: [
          {
            question: "34 + 28 = ؟",
            options: ["60", "62", "64", "66"],
            correct: "62",
          },
          {
            question: "56 - 19 = ؟",
            options: ["35", "37", "39", "41"],
            correct: "37",
          },
          {
            question: "73 + 18 = ؟",
            options: ["89", "91", "93", "95"],
            correct: "91",
          },
          {
            question: "85 - 37 = ؟",
            options: ["46", "48", "50", "52"],
            correct: "48",
          },
          {
            question: "29 + 35 = ؟",
            options: ["62", "64", "66", "68"],
            correct: "64",
          },
          {
            question: "92 - 46 = ؟",
            options: ["44", "46", "48", "50"],
            correct: "46",
          },
          {
            question: "66 + 17 = ؟",
            options: ["81", "83", "85", "87"],
            correct: "83",
          },
          {
            question: "للتحقق من 58 - 29 = 29؟",
            options: ["29 + 29", "58 - 29", "58 + 29", "29 - 58"],
            correct: "29 + 29",
          },
          {
            question: "47 + 25 يمكن حسابه؟",
            options: ["40 + 20 + 7 + 5", "47 + 20 + 5", "50 + 25 - 3", "كلها"],
            correct: "كلها",
          },
          {
            question: "64 - 28 = ؟",
            options: ["34", "36", "38", "40"],
            correct: "36",
          },
        ],
      },
      unit3: {
        fr: [
          {
            question: "Une ligne droite ?",
            options: ["Ne tourne jamais", "Tourne parfois", "Tourne toujours", "N'existe pas"],
            correct: "Ne tourne jamais",
          },
          {
            question: "Combien de côtés a un pentagone ?",
            options: ["4", "5", "6", "7"],
            correct: "5",
          },
          {
            question: "Une ligne courbe ?",
            options: ["Est droite", "N'est jamais droite", "Change de direction", "N'existe pas"],
            correct: "Change de direction",
          },
          {
            question: "Un hexagone a combien de côtés ?",
            options: ["5", "6", "7", "8"],
            correct: "6",
          },
          {
            question: "Le plus de côtés ?",
            options: ["Triangle", "Carré", "Pentagone", "Hexagone"],
            correct: "Hexagone",
          },
          {
            question: "Un polygone est ?",
            options: ["Rond", "Fermé avec côtés droits", "Ouvert", "Sans côtés"],
            correct: "Fermé avec côtés droits",
          },
          {
            question: "Combien d'angles a un triangle ?",
            options: ["2", "3", "4", "5"],
            correct: "3",
          },
          {
            question: "Un carré a tous ses angles ?",
            options: ["Différents", "Droits", "Aigus", "Obtus"],
            correct: "Droits",
          },
          {
            question: "Pas un polygone ?",
            options: ["Triangle", "Carré", "Cercle", "Rectangle"],
            correct: "Cercle",
          },
          {
            question: "Un rectangle a ?",
            options: ["4 côtés égaux", "4 côtés différents", "2 longs et 2 courts", "3 côtés"],
            correct: "2 longs et 2 courts",
          },
        ],
        ar: [
          {
            question: "الخط المستقيم؟",
            options: ["لا ينحني أبداً", "ينحني أحياناً", "ينحني دائماً", "غير موجود"],
            correct: "لا ينحني أبداً",
          },
          {
            question: "كم ضلع للخماسي؟",
            options: ["4", "5", "6", "7"],
            correct: "5",
          },
          {
            question: "الخط المنحني؟",
            options: ["مستقيم", "ليس مستقيماً أبداً", "يغير الاتجاه", "غير موجود"],
            correct: "يغير الاتجاه",
          },
          {
            question: "السداسي له كم ضلع؟",
            options: ["5", "6", "7", "8"],
            correct: "6",
          },
          {
            question: "أكثر أضلاع؟",
            options: ["مثلث", "مربع", "خماسي", "سداسي"],
            correct: "سداسي",
          },
          {
            question: "المضلع هو؟",
            options: ["دائري", "مغلق بأضلاع مستقيمة", "مفتوح", "بدون أضلاع"],
            correct: "مغلق بأضلاع مستقيمة",
          },
          {
            question: "كم زاوية للمثلث؟",
            options: ["2", "3", "4", "5"],
            correct: "3",
          },
          {
            question: "المربع له جميع زواياه؟",
            options: ["مختلفة", "قائمة", "حادة", "منفرجة"],
            correct: "قائمة",
          },
          {
            question: "ليس مضلعاً؟",
            options: ["مثلث", "مربع", "دائرة", "مستطيل"],
            correct: "دائرة",
          },
          {
            question: "المستطيل له؟",
            options: ["4 أضلاع متساوية", "4 أضلاع مختلفة", "ضلعان طويلان وقصيران", "3 أضلاع"],
            correct: "ضلعان طويلان وقصيران",
          },
        ],
      },
      unit4: {
        fr: [
          {
            question: "Combien de minutes dans une heure ?",
            options: ["50", "60", "70", "80"],
            correct: "60",
          },
          {
            question: "Pour mesurer un crayon ?",
            options: ["Mètre", "Centimètre", "Kilomètre", "Millimètre"],
            correct: "Centimètre",
          },
          {
            question: "1 mètre = ? centimètres",
            options: ["10", "100", "1000", "10000"],
            correct: "100",
          },
          {
            question: "3h + 2h = ?",
            options: ["4h", "5h", "6h", "1h"],
            correct: "5h",
          },
          {
            question: "Pour mesurer la classe ?",
            options: ["Centimètre", "Mètre", "Millimètre", "Kilomètre"],
            correct: "Mètre",
          },
          {
            question: "2 mètres = ? centimètres",
            options: ["20", "200", "2000", "20000"],
            correct: "200",
          },
          {
            question: "Une demi-heure = ?",
            options: ["15 min", "30 min", "45 min", "60 min"],
            correct: "30 min",
          },
          {
            question: "Pour peser un enfant ?",
            options: ["Gramme", "Kilogramme", "Tonne", "Litre"],
            correct: "Kilogramme",
          },
          {
            question: "1 kg = ? grammes",
            options: ["10", "100", "1000", "10000"],
            correct: "1000",
          },
          {
            question: "Un quart d'heure = ?",
            options: ["10 min", "15 min", "20 min", "25 min"],
            correct: "15 min",
          },
        ],
        ar: [
          {
            question: "كم دقيقة في الساعة؟",
            options: ["50", "60", "70", "80"],
            correct: "60",
          },
          {
            question: "لقياس القلم؟",
            options: ["متر", "سنتيمتر", "كيلومتر", "مليمتر"],
            correct: "سنتيمتر",
          },
          {
            question: "1 متر = ؟ سنتيمتر",
            options: ["10", "100", "1000", "10000"],
            correct: "100",
          },
          {
            question: "3س + 2س = ؟",
            options: ["4س", "5س", "6س", "1س"],
            correct: "5س",
          },
          {
            question: "لقياس الفصل؟",
            options: ["سنتيمتر", "متر", "مليمتر", "كيلومتر"],
            correct: "متر",
          },
          {
            question: "2 متر = ؟ سنتيمتر",
            options: ["20", "200", "2000", "20000"],
            correct: "200",
          },
          {
            question: "نصف ساعة = ؟",
            options: ["15 د", "30 د", "45 د", "60 د"],
            correct: "30 د",
          },
          {
            question: "لوزن طفل؟",
            options: ["غرام", "كيلوغرام", "طن", "لتر"],
            correct: "كيلوغرام",
          },
          {
            question: "1 كغ = ؟ غرام",
            options: ["10", "100", "1000", "10000"],
            correct: "1000",
          },
          {
            question: "ربع ساعة = ؟",
            options: ["10 د", "15 د", "20 د", "25 د"],
            correct: "15 د",
          },
        ],
      },
      unit5: {
        fr: [
          {
            question: "Marie a 15 billes, donne 7. Reste ?",
            options: ["6", "7", "8", "9"],
            correct: "8",
          },
          {
            question: "23 pommes + 18 poires = ? fruits",
            options: ["39", "40", "41", "42"],
            correct: "41",
          },
          {
            question: "50€ - livre 12€ = ?",
            options: ["36€", "37€", "38€", "39€"],
            correct: "38€",
          },
          {
            question: "24 chocolats - 9 mangés = ?",
            options: ["13", "14", "15", "16"],
            correct: "15",
          },
          {
            question: "16 cartes lundi + 25 mardi = ?",
            options: ["39", "40", "41", "42"],
            correct: "41",
          },
          {
            question: "35 poules - 18 vendues = ?",
            options: ["15", "16", "17", "18"],
            correct: "17",
          },
          {
            question: "14 filles + 12 garçons = ? élèves",
            options: ["24", "25", "26", "27"],
            correct: "26",
          },
          {
            question: "42 autocollants - 15 collés = ?",
            options: ["25", "26", "27", "28"],
            correct: "27",
          },
          {
            question: "28 œufs - 12 utilisés = ?",
            options: ["14", "15", "16", "17"],
            correct: "16",
          },
          {
            question: "19 oiseaux - 8 envolés = ?",
            options: ["9", "10", "11", "12"],
            correct: "11",
          },
        ],
        ar: [
          {
            question: "مريم لديها 15 كرة، أعطت 7. بقي؟",
            options: ["6", "7", "8", "9"],
            correct: "8",
          },
          {
            question: "23 تفاحة + 18 إجاصة = ؟ فاكهة",
            options: ["39", "40", "41", "42"],
            correct: "41",
          },
          {
            question: "50€ - كتاب 12€ = ؟",
            options: ["36€", "37€", "38€", "39€"],
            correct: "38€",
          },
          {
            question: "24 شوكولاتة - 9 مأكولة = ؟",
            options: ["13", "14", "15", "16"],
            correct: "15",
          },
          {
            question: "16 بطاقة الاثنين + 25 الثلاثاء = ؟",
            options: ["39", "40", "41", "42"],
            correct: "41",
          },
          {
            question: "35 دجاجة - 18 مباعة = ؟",
            options: ["15", "16", "17", "18"],
            correct: "17",
          },
          {
            question: "14 بنت + 12 ولد = ؟ طالب",
            options: ["24", "25", "26", "27"],
            correct: "26",
          },
          {
            question: "42 ملصق - 15 ملصق = ؟",
            options: ["25", "26", "27", "28"],
            correct: "27",
          },
          {
            question: "28 بيضة - 12 مستعملة = ؟",
            options: ["14", "15", "16", "17"],
            correct: "16",
          },
          {
            question: "19 طائر - 8 طار = ؟",
            options: ["9", "10", "11", "12"],
            correct: "11",
          },
        ],
      },
    },
    "3": {
      unit1: {
        fr: [
          {
            question: "Dans 456, le chiffre des centaines ?",
            options: ["4", "5", "6", "456"],
            correct: "4",
          },
          {
            question: "Le plus grand : 234, 243, 324, 342",
            options: ["234", "243", "324", "342"],
            correct: "342",
          },
          {
            question: "567 = 500 + 60 + ?",
            options: ["5", "6", "7", "8"],
            correct: "7",
          },
          {
            question: "Après 299 ?",
            options: ["298", "300", "301", "399"],
            correct: "300",
          },
          {
            question: "Dans 638, combien de dizaines ?",
            options: ["6", "3", "8", "63"],
            correct: "63",
          },
          {
            question: "4 centaines + 2 dizaines + 7 unités = ?",
            options: ["247", "427", "724", "472"],
            correct: "427",
          },
          {
            question: "Plus proche de 500 ?",
            options: ["485", "495", "505", "515"],
            correct: "495",
          },
          {
            question: "789 = ? + 80 + 9",
            options: ["700", "800", "78", "89"],
            correct: "700",
          },
          {
            question: "Ordre croissant : 156, 165, 516, 561",
            options: ["156,165,516,561", "561,516,165,156", "516,561,156,165", "165,156,561,516"],
            correct: "156,165,516,561",
          },
          {
            question: "Trois cent vingt-cinq = ?",
            options: ["235", "325", "352", "523"],
            correct: "325",
          },
        ],
        ar: [
          {
            question: "في 456، رقم المئات؟",
            options: ["4", "5", "6", "456"],
            correct: "4",
          },
          {
            question: "الأكبر: 234, 243, 324, 342",
            options: ["234", "243", "324", "342"],
            correct: "342",
          },
          {
            question: "567 = 500 + 60 + ؟",
            options: ["5", "6", "7", "8"],
            correct: "7",
          },
          {
            question: "بعد 299؟",
            options: ["298", "300", "301", "399"],
            correct: "300",
          },
          {
            question: "في 638، كم عشرة؟",
            options: ["6", "3", "8", "63"],
            correct: "63",
          },
          {
            question: "4 مئات + 2 عشرات + 7 وحدات = ؟",
            options: ["247", "427", "724", "472"],
            correct: "427",
          },
          {
            question: "أقرب إلى 500؟",
            options: ["485", "495", "505", "515"],
            correct: "495",
          },
          {
            question: "789 = ؟ + 80 + 9",
            options: ["700", "800", "78", "89"],
            correct: "700",
          },
          {
            question: "ترتيب تصاعدي: 156, 165, 516, 561",
            options: ["156,165,516,561", "561,516,165,156", "516,561,156,165", "165,156,561,516"],
            correct: "156,165,516,561",
          },
          {
            question: "ثلاثمائة وخمسة وعشرون = ؟",
            options: ["235", "325", "352", "523"],
            correct: "325",
          },
        ],
      },
      unit2: {
        fr: [
          {
            question: "234 + 156 = ?",
            options: ["380", "390", "400", "410"],
            correct: "390",
          },
          {
            question: "567 - 289 = ?",
            options: ["278", "288", "298", "308"],
            correct: "278",
          },
          {
            question: "7 × 8 = ?",
            options: ["48", "54", "56", "63"],
            correct: "56",
          },
          {
            question: "63 ÷ 9 = ?",
            options: ["6", "7", "8", "9"],
            correct: "7",
          },
          {
            question: "Pour calculer 6 × 7, je peux faire :",
            options: ["6 + 7", "(6 × 6) + 6", "(6 × 5) + (6 × 2)", "6 - 7"],
            correct: "(6 × 5) + (6 × 2)",
          },
          {
            question: "345 + 278 = ?",
            options: ["613", "623", "633", "643"],
            correct: "623",
          },
          {
            question: "9 × 6 = ?",
            options: ["45", "48", "54", "60"],
            correct: "54",
          },
          {
            question: "72 ÷ 8 = ?",
            options: ["7", "8", "9", "10"],
            correct: "9",
          },
          {
            question: "Dans la division 45 ÷ 5 = 9, le dividende est :",
            options: ["45", "5", "9", "40"],
            correct: "45",
          },
          {
            question: "456 - 189 = ?",
            options: ["267", "277", "287", "297"],
            correct: "267",
          },
        ],
        ar: [
          {
            question: "234 + 156 = ؟",
            options: ["380", "390", "400", "410"],
            correct: "390",
          },
          {
            question: "567 - 289 = ؟",
            options: ["278", "288", "298", "308"],
            correct: "278",
          },
          {
            question: "7 × 8 = ؟",
            options: ["48", "54", "56", "63"],
            correct: "56",
          },
          {
            question: "63 ÷ 9 = ؟",
            options: ["6", "7", "8", "9"],
            correct: "7",
          },
          {
            question: "لحساب 6 × 7، يمكنني أن أفعل:",
            options: ["6 + 7", "(6 × 6) + 6", "(6 × 5) + (6 × 2)", "6 - 7"],
            correct: "(6 × 5) + (6 × 2)",
          },
          {
            question: "345 + 278 = ؟",
            options: ["613", "623", "633", "643"],
            correct: "623",
          },
          {
            question: "9 × 6 = ؟",
            options: ["45", "48", "54", "60"],
            correct: "54",
          },
          {
            question: "72 ÷ 8 = ؟",
            options: ["7", "8", "9", "10"],
            correct: "9",
          },
          {
            question: "في القسمة 45 ÷ 5 = 9، المقسوم هو:",
            options: ["45", "5", "9", "40"],
            correct: "45",
          },
          {
            question: "456 - 189 = ؟",
            options: ["267", "277", "287", "297"],
            correct: "267",
          },
        ],
      },
      unit3: {
        fr: [
          {
            question: "Un angle droit mesure :",
            options: ["45°", "90°", "180°", "360°"],
            correct: "90°",
          },
          {
            question: "Deux droites qui ne se rencontrent jamais sont :",
            options: ["Perpendiculaires", "Parallèles", "Sécantes", "Courbes"],
            correct: "Parallèles",
          },
          {
            question: "Un triangle isocèle a :",
            options: ["3 côtés égaux", "2 côtés égaux", "Aucun côté égal", "4 côtés égaux"],
            correct: "2 côtés égaux",
          },
          {
            question: "La symétrie d'une figure par rapport à un axe :",
            options: ["La réduit", "L'agrandit", "La reproduit identique", "La déforme"],
            correct: "La reproduit identique",
          },
          {
            question: "Un losange a :",
            options: ["4 côtés égaux", "4 angles droits", "2 côtés parallèles", "3 côtés"],
            correct: "4 côtés égaux",
          },
          {
            question: "Deux droites perpendiculaires forment :",
            options: ["Un angle aigu", "Un angle droit", "Un angle obtus", "Un angle plat"],
            correct: "Un angle droit",
          },
          {
            question: "Un triangle équilatéral a :",
            options: ["2 côtés égaux", "3 côtés égaux", "Aucun côté égal", "4 côtés égaux"],
            correct: "3 côtés égaux",
          },
          {
            question: "L'axe de symétrie d'un carré :",
            options: ["N'existe pas", "Il y en a 2", "Il y en a 4", "Il y en a 1"],
            correct: "Il y en a 4",
          },
          {
            question: "Un parallélogramme a :",
            options: ["4 angles droits", "2 côtés parallèles", "4 côtés parallèles 2 à 2", "3 côtés"],
            correct: "4 côtés parallèles 2 à 2",
          },
          {
            question: "Un angle obtus mesure :",
            options: ["Moins de 90°", "Exactement 90°", "Plus de 90°", "180°"],
            correct: "Plus de 90°",
          },
        ],
        ar: [
          {
            question: "الزاوية القائمة تقيس:",
            options: ["45°", "90°", "180°", "360°"],
            correct: "90°",
          },
          {
            question: "خطان لا يلتقيان أبداً هما:",
            options: ["متعامدان", "متوازيان", "متقاطعان", "منحنيان"],
            correct: "متوازيان",
          },
          {
            question: "المثلث متساوي الساقين له:",
            options: ["3 أضلاع متساوية", "ضلعان متساويان", "لا أضلاع متساوية", "4 أضلاع متساوية"],
            correct: "ضلعان متساويان",
          },
          {
            question: "تماثل شكل حول محور:",
            options: ["يصغره", "يكبره", "ينتج شكلاً مطابقاً", "يشوهه"],
            correct: "ينتج شكلاً مطابقاً",
          },
          {
            question: "المعين له:",
            options: ["4 أضلاع متساوية", "4 زوايا قائمة", "ضلعان متوازيان", "3 أضلاع"],
            correct: "4 أضلاع متساوية",
          },
          {
            question: "خطان متعامدان يشكلان:",
            options: ["زاوية حادة", "زاوية قائمة", "زاوية منفرجة", "زاوية مستقيمة"],
            correct: "زاوية قائمة",
          },
          {
            question: "المثلث متساوي الأضلاع له:",
            options: ["ضلعان متساويان", "3 أضلاع متساوية", "لا أضلاع متساوية", "4 أضلاع متساوية"],
            correct: "3 أضلاع متساوية",
          },
          {
            question: "محور التماثل للمربع:",
            options: ["غير موجود", "يوجد 2", "يوجد 4", "يوجد 1"],
            correct: "يوجد 4",
          },
          {
            question: "متوازي الأضلاع له:",
            options: ["4 زوايا قائمة", "ضلعان متوازيان", "4 أضلاع متوازية اثنين اثنين", "3 أضلاع"],
            correct: "4 أضلاع متوازية اثنين اثنين",
          },
          {
            question: "الزاوية المنفرجة تقيس:",
            options: ["أقل من 90°", "بالضبط 90°", "أكثر من 90°", "180°"],
            correct: "أكثر من 90°",
          },
        ],
      },
      unit4: {
        fr: [
          {
            question: "1/2 représente :",
            options: ["Un entier", "Une moitié", "Un quart", "Un tiers"],
            correct: "Une moitié",
          },
          {
            question: "Quelle fraction représente la partie colorée ? (2 parts sur 4)",
            options: ["1/4", "2/4", "3/4", "4/4"],
            correct: "2/4",
          },
          {
            question: "1/4 + 1/4 = ?",
            options: ["1/8", "2/8", "2/4", "1/2"],
            correct: "2/4",
          },
          {
            question: "Quelle fraction est la plus grande ?",
            options: ["1/2", "1/3", "1/4", "1/5"],
            correct: "1/2",
          },
          {
            question: "3/3 = ?",
            options: ["0", "1", "3", "1/3"],
            correct: "1",
          },
          {
            question: "Dans une pizza coupée en 8 parts, si je mange 3 parts, j'ai mangé :",
            options: ["3/5", "3/8", "5/8", "8/3"],
            correct: "3/8",
          },
          {
            question: "2/4 est égal à :",
            options: ["1/2", "1/4", "4/2", "2/2"],
            correct: "1/2",
          },
          {
            question: "Pour représenter 1/3, je divise en :",
            options: ["2 parts égales", "3 parts égales", "4 parts égales", "5 parts égales"],
            correct: "3 parts égales",
          },
          {
            question: "Quelle fraction représente un entier ?",
            options: ["3/4", "4/3", "4/4", "1/4"],
            correct: "4/4",
          },
          {
            question: "1/5 + 2/5 = ?",
            options: ["3/10", "3/5", "1/5", "2/5"],
            correct: "3/5",
          },
        ],
        ar: [
          {
            question: "1/2 يمثل:",
            options: ["عدد صحيح", "نصف", "ربع", "ثلث"],
            correct: "نصف",
          },
          {
            question: "أي كسر يمثل الجزء الملون؟ (جزءان من 4)",
            options: ["1/4", "2/4", "3/4", "4/4"],
            correct: "2/4",
          },
          {
            question: "1/4 + 1/4 = ؟",
            options: ["1/8", "2/8", "2/4", "1/2"],
            correct: "2/4",
          },
          {
            question: "أي كسر أكبر؟",
            options: ["1/2", "1/3", "1/4", "1/5"],
            correct: "1/2",
          },
          {
            question: "3/3 = ؟",
            options: ["0", "1", "3", "1/3"],
            correct: "1",
          },
          {
            question: "في بيتزا مقطعة إلى 8 قطع، إذا أكلت 3 قطع، فقد أكلت:",
            options: ["3/5", "3/8", "5/8", "8/3"],
            correct: "3/8",
          },
          {
            question: "2/4 يساوي:",
            options: ["1/2", "1/4", "4/2", "2/2"],
            correct: "1/2",
          },
          {
            question: "لتمثيل 1/3، أقسم إلى:",
            options: ["جزءين متساويين", "3 أجزاء متساوية", "4 أجزاء متساوية", "5 أجزاء متساوية"],
            correct: "3 أجزاء متساوية",
          },
          {
            question: "أي كسر يمثل عدداً صحيحاً؟",
            options: ["3/4", "4/3", "4/4", "1/4"],
            correct: "4/4",
          },
          {
            question: "1/5 + 2/5 = ؟",
            options: ["3/10", "3/5", "1/5", "2/5"],
            correct: "3/5",
          },
        ],
      },
      unit5: {
        fr: [
          {
            question: "Calcule le périmètre d'un carré de côté 8 cm",
            options: ["16 cm", "24 cm", "32 cm", "64 cm"],
            correct: "32 cm",
          },
          {
            question: "Calcule l'aire d'un rectangle de longueur 12 cm et largeur 5 cm",
            options: ["17 cm²", "34 cm²", "60 cm²", "120 cm²"],
            correct: "60 cm²",
          },
          {
            question: "Un angle de 45° est :",
            options: ["Droit", "Aigu", "Obtus", "Plat"],
            correct: "Aigu",
          },
          {
            question: "Combien mesure un angle droit ?",
            options: ["45°", "90°", "180°", "360°"],
            correct: "90°",
          },
          {
            question: "Le périmètre d'un triangle équilatéral de côté 6 cm est :",
            options: ["12 cm", "18 cm", "24 cm", "36 cm"],
            correct: "18 cm",
          },
          {
            question: "L'aire d'un carré de côté 7 cm est ?",
            options: ["14 cm²", "28 cm²", "49 cm²", "70 cm²"],
            correct: "49 cm²",
          },
          {
            question: "Un angle de 120° est :",
            options: ["Droit", "Aigu", "Obtus", "Plat"],
            correct: "Obtus",
          },
          {
            question: "Le périmètre d'un rectangle de longueur 15 cm et largeur 8 cm est ?",
            options: ["23 cm", "46 cm", "60 cm", "120 cm"],
            correct: "46 cm",
          },
          {
            question: "Pour calculer l'aire d'un triangle, j'utilise la formule :",
            options: ["base × hauteur", "(base × hauteur) ÷ 2", "base + hauteur", "2 × (base + hauteur)"],
            correct: "(base × hauteur) ÷ 2",
          },
          {
            question: "L'aire d'un triangle de base 10 cm et hauteur 6 cm est ?",
            options: ["30 cm²", "60 cm²", "90 cm²", "120 cm²"],
            correct: "30 cm²",
          },
        ],
        ar: [
          {
            question: "احسب محيط مربع ضلعه 8 سم",
            options: ["16 سم", "24 سم", "32 سم", "64 سم"],
            correct: "32 سم",
          },
          {
            question: "احسب مساحة مستطيل طوله 12 سم وعرضه 5 سم",
            options: ["17 سم²", "34 سم²", "60 سم²", "120 سم²"],
            correct: "60 سم²",
          },
          {
            question: "زاوية 45° هي:",
            options: ["قائمة", "حادة", "منفرجة", "مستقيمة"],
            correct: "حادة",
          },
          {
            question: "كم تقيس الزاوية القائمة؟",
            options: ["45°", "90°", "180°", "360°"],
            correct: "90°",
          },
          {
            question: "محيط مثلث متساوي الأضلاع ضلعه 6 سم هو:",
            options: ["12 سم", "18 سم", "24 سم", "36 سم"],
            correct: "18 سم",
          },
          {
            question: "مساحة مربع ضلعه 7 سم هي؟",
            options: ["14 سم²", "28 سم²", "49 سم²", "70 سم²"],
            correct: "49 سم²",
          },
          {
            question: "زاوية 120° هي:",
            options: ["قائمة", "حادة", "منفرجة", "مستقيمة"],
            correct: "منفرجة",
          },
          {
            question: "محيط مستطيل طوله 15 سم وعرضه 8 سم هو؟",
            options: ["23 سم", "46 سم", "60 سم", "120 سم"],
            correct: "46 سم",
          },
          {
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
            question: "مساحة مثلث قاعدته 10 سم وارتفاعه 6 سم هي؟",
            options: ["30 سم²", "60 سم²", "90 سم²", "120 سم²"],
            correct: "30 سم²",
          },
        ],
      },
      unit6: {
        fr: [
          {
            question: "Paul a 24 billes. Il les partage équitablement entre ses 3 amis. Combien chaque ami reçoit-il ?",
            options: ["6", "7", "8", "9"],
            correct: "8",
          },
          {
            question: "Une boulangère fait 5 pains par heure. Combien en fait-elle en 4 heures ?",
            options: ["15", "20", "25", "30"],
            correct: "20",
          },
          {
            question: "Marie achète 3 paquets de 8 bonbons. Combien a-t-elle de bonbons au total ?",
            options: ["20", "22", "24", "26"],
            correct: "24",
          },
          {
            question: "Un fermier a 45 œufs. Il les met dans des boîtes de 9. Combien de boîtes peut-il remplir ?",
            options: ["4", "5", "6", "7"],
            correct: "5",
          },
          {
            question:
              "Sophie a 15 euros. Elle achète un livre à 8 euros et un stylo à 3 euros. Combien lui reste-t-il ?",
            options: ["3", "4", "5", "6"],
            correct: "4",
          },
          {
            question: "Dans une classe, il y a 14 filles et 12 garçons. Combien d'élèves au total ?",
            options: ["24", "25", "26", "27"],
            correct: "26",
          },
          {
            question: "Tom a 42 autocollants. Il en colle 15 dans son album. Combien lui en reste-t-il ?",
            options: ["25", "26", "27", "28"],
            correct: "27",
          },
          {
            question: "Maman achète 28 œufs. Elle en utilise 12 pour faire un gâteau. Combien en reste-t-il ?",
            options: ["14", "15", "16", "17"],
            correct: "16",
          },
          {
            question: "Il y a 19 oiseaux sur un arbre. 8 s'envolent. Combien en reste-t-il ?",
            options: ["9", "10", "11", "12"],
            correct: "11",
          },
          {
            question: "Un magasin vend 8 vélos par jour. Combien en vend-il en une semaine (7 jours) ?",
            options: ["48", "52", "56", "60"],
            correct: "56",
          },
        ],
        ar: [
          {
            question: "لدى بول 24 كرة. يقسمها بالتساوي بين أصدقائه الثلاثة. كم يحصل كل صديق؟",
            options: ["6", "7", "8", "9"],
            correct: "8",
          },
          {
            question: "تصنع الخبازة 5 أرغفة في الساعة. كم تصنع في 4 ساعات؟",
            options: ["15", "20", "25", "30"],
            correct: "20",
          },
          {
            question: "اشترت مريم 3 علب من 8 حلوى. كم حلوى لديها في المجموع؟",
            options: ["20", "22", "24", "26"],
            correct: "24",
          },
          {
            question: "لدى المزارع 45 بيضة. يضعها في علب من 9. كم علبة يمكنه ملؤها؟",
            options: ["4", "5", "6", "7"],
            correct: "5",
          },
          {
            question: "لدى صوفيا 15 يورو. اشترت كتاباً بـ 8 يورو وقلماً بـ 3 يورو. كم بقي معها؟",
            options: ["3", "4", "5", "6"],
            correct: "4",
          },
          {
            question: "في فصل، يوجد 14 بنت و 12 ولد. كم طالب في المجموع؟",
            options: ["24", "25", "26", "27"],
            correct: "26",
          },
          {
            question: "لدى توم 42 ملصق. لصق 15 في ألبومه. كم بقي معه؟",
            options: ["25", "26", "27", "28"],
            correct: "27",
          },
          {
            question: "اشترت الأم 28 بيضة. استعملت 12 لصنع كعكة. كم بقيت؟",
            options: ["14", "15", "16", "17"],
            correct: "16",
          },
          {
            question: "على الشجرة 19 طائر. طار 8. كم بقي؟",
            options: ["9", "10", "11", "12"],
            correct: "11",
          },
          {
            question: "يبيع المتجر 8 دراجات يومياً. كم يبيع في أسبوع (7 أيام)؟",
            options: ["48", "52", "56", "60"],
            correct: "56",
          },
        ],
      },
    },
    "4": {
      unit1: {
        fr: [
          {
            question: "Écris en chiffres : huit mille quatre cent vingt-trois",
            options: ["8432", "8243", "8423", "8324"],
            correct: "8423",
          },
          {
            question: "Dans 5 672, le chiffre des milliers est :",
            options: ["5", "6", "7", "2"],
            correct: "5",
          },
          {
            question: "Décompose 3 456 : ? + 400 + 50 + 6",
            options: ["300", "3000", "30", "3"],
            correct: "3000",
          },
          {
            question: "Quel est le plus grand nombre ?",
            options: ["2 345", "2 354", "2 435", "2 453"],
            correct: "2 453",
          },
          {
            question: "7 892 = 7 000 + 800 + 90 + ?",
            options: ["7", "8", "9", "2"],
            correct: "2",
          },
          {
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
            question: "Quel nombre vient juste avant 5 000 ?",
            options: ["4998", "4999", "5001", "5002"],
            correct: "4999",
          },
          {
            question: "Dans 6 789, combien y a-t-il de centaines ?",
            options: ["6", "7", "67", "678"],
            correct: "67",
          },
          {
            question: "Écris le nombre qui a 3 milliers, 5 centaines, 2 dizaines et 8 unités",
            options: ["3528", "3258", "5328", "8253"],
            correct: "3528",
          },
          {
            question: "Quel nombre est le plus proche de 2 500 ?",
            options: ["2 485", "2 495", "2 505", "2 515"],
            correct: "2 505",
          },
        ],
        ar: [
          {
            question: "اكتب بالأرقام: ثمانية آلاف وأربعمائة وثلاثة وعشرون",
            options: ["8432", "8243", "8423", "8324"],
            correct: "8423",
          },
          {
            question: "في 5672، رقم الآلاف هو:",
            options: ["5", "6", "7", "2"],
            correct: "5",
          },
          {
            question: "فكك 3456: ؟ + 400 + 50 + 6",
            options: ["300", "3000", "30", "3"],
            correct: "3000",
          },
          {
            question: "ما هو أكبر رقم؟",
            options: ["2345", "2354", "2435", "2453"],
            correct: "2453",
          },
          {
            question: "7892 = 7000 + 800 + 90 + ؟",
            options: ["7", "8", "9", "2"],
            correct: "2",
          },
          {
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
            question: "أي رقم يأتي مباشرة قبل 5000؟",
            options: ["4998", "4999", "5001", "5002"],
            correct: "4999",
          },
          {
            question: "في 6789، كم مئة؟",
            options: ["6", "7", "67", "678"],
            correct: "67",
          },
          {
            question: "اكتب الرقم الذي له 3 آلاف و 5 مئات و 2 عشرات و 8 وحدات",
            options: ["3528", "3258", "5328", "8253"],
            correct: "3528",
          },
          {
            question: "أي رقم أقرب إلى 2500؟",
            options: ["2485", "2495", "2505", "2515"],
            correct: "2505",
          },
        ],
      },
      unit2: {
        fr: [
          {
            question: "1 234 + 2 567 = ?",
            options: ["3701", "3801", "3901", "4001"],
            correct: "3801",
          },
          {
            question: "5 000 - 1 234 = ?",
            options: ["3766", "3866", "3966", "4066"],
            correct: "3766",
          },
          {
            question: "23 × 45 = ?",
            options: ["1025", "1035", "1045", "1055"],
            correct: "1035",
          },
          {
            question: "144 ÷ 12 = ?",
            options: ["10", "11", "12", "13"],
            correct: "12",
          },
          {
            question: "Pour calculer 25 × 16, je peux faire :",
            options: ["25 × 10 + 25 × 6", "25 × 20 - 25 × 4", "Les deux", "Aucune"],
            correct: "Les deux",
          },
          {
            question: "2 345 + 1 789 = ?",
            options: ["4124", "4134", "4144", "4154"],
            correct: "4134",
          },
          {
            question: "34 × 28 = ?",
            options: ["942", "952", "962", "972"],
            correct: "952",
          },
          {
            question: "168 ÷ 14 = ?",
            options: ["10", "11", "12", "13"],
            correct: "12",
          },
          {
            question: "Dans la division 156 ÷ 12 = 13, le reste est :",
            options: ["0", "1", "2", "3"],
            correct: "0",
          },
          {
            question: "4 567 - 1 890 = ?",
            options: ["2677", "2777", "2877", "2977"],
            correct: "2677",
          },
        ],
        ar: [
          {
            question: "1234 + 2567 = ؟",
            options: ["3701", "3801", "3901", "4001"],
            correct: "3801",
          },
          {
            question: "5000 - 1234 = ؟",
            options: ["3766", "3866", "3966", "4066"],
            correct: "3766",
          },
          {
            question: "23 × 45 = ؟",
            options: ["1025", "1035", "1045", "1055"],
            correct: "1035",
          },
          {
            question: "144 ÷ 12 = ؟",
            options: ["10", "11", "12", "13"],
            correct: "12",
          },
          {
            question: "لحساب 25 × 16، يمكنني أن أفعل:",
            options: ["25 × 10 + 25 × 6", "25 × 20 - 25 × 4", "الاثنان", "لا شيء"],
            correct: "الاثنان",
          },
          {
            question: "2345 + 1789 = ؟",
            options: ["4124", "4134", "4144", "4154"],
            correct: "4134",
          },
          {
            question: "34 × 28 = ؟",
            options: ["942", "952", "962", "972"],
            correct: "952",
          },
          {
            question: "168 ÷ 14 = ؟",
            options: ["10", "11", "12", "13"],
            correct: "12",
          },
          {
            question: "في القسمة 156 ÷ 12 = 13، الباقي هو:",
            options: ["0", "1", "2", "3"],
            correct: "0",
          },
          {
            question: "4567 - 1890 = ؟",
            options: ["2677", "2777", "2877", "2977"],
            correct: "2677",
          },
        ],
      },
      unit3: {
        fr: [
          {
            question: "3/4 et 6/8 sont :",
            options: ["Différentes", "Équivalentes", "Incomparables", "Fausses"],
            correct: "Équivalentes",
          },
          {
            question: "Quel nombre décimal représente 3/4 ?",
            options: ["0,25", "0,5", "0,75", "1,25"],
            correct: "0,75",
          },
          {
            question: "Dans 4,67, le chiffre des dixièmes est :",
            options: ["4", "6", "7", "67"],
            correct: "6",
          },
          {
            question: "Quel est le plus grand nombre ?",
            options: ["2,3", "2,03", "2,30", "2,300"],
            correct: "2,3",
          },
          {
            question: "0,1 représente :",
            options: ["Un dixième", "Un centième", "Un millième", "Un entier"],
            correct: "Un dixième",
          },
          {
            question: "Écris 0,5 sous forme de fraction",
            options: ["1/5", "1/2", "2/5", "5/1"],
            correct: "1/2",
          },
          {
            question: "Simplifie 8/12",
            options: ["4/6", "2/3", "1/2", "8/12"],
            correct: "2/3",
          },
          {
            question: "Écris 7/10 en nombre décimal",
            options: ["0,07", "0,7", "7,0", "70"],
            correct: "0,7",
          },
          {
            question: "2,5 + 1,3 = ?",
            options: ["3,7", "3,8", "3,9", "4,0"],
            correct: "3,8",
          },
          {
            question: "5,2 - 2,8 = ?",
            options: ["2,3", "2,4", "2,5", "2,6"],
            correct: "2,4",
          },
        ],
        ar: [
          {
            question: "3/4 و 6/8 هما:",
            options: ["مختلفان", "متكافئان", "غير قابلان للمقارنة", "خاطئان"],
            correct: "متكافئان",
          },
          {
            question: "أي رقم عشري يمثل 3/4؟",
            options: ["0.25", "0.5", "0.75", "1.25"],
            correct: "0.75",
          },
          {
            question: "في 4.67، رقم الأعشار هو:",
            options: ["4", "6", "7", "67"],
            correct: "6",
          },
          {
            question: "ما هو أكبر رقم؟",
            options: ["2.3", "2.03", "2.30", "2.300"],
            correct: "2.3",
          },
          {
            question: "0.1 يمثل:",
            options: ["عُشر", "جُزء من مئة", "جُزء من ألف", "عدد صحيح"],
            correct: "عُشر",
          },
          {
            question: "اكتب 0.5 على شكل كسر",
            options: ["1/5", "1/2", "2/5", "5/1"],
            correct: "1/2",
          },
          {
            question: "بسط 8/12",
            options: ["4/6", "2/3", "1/2", "8/12"],
            correct: "2/3",
          },
          {
            question: "اكتب 7/10 كرقم عشري",
            options: ["0.07", "0.7", "7.0", "70"],
            correct: "0.7",
          },
          {
            question: "2.5 + 1.3 = ؟",
            options: ["3.7", "3.8", "3.9", "4.0"],
            correct: "3.8",
          },
          {
            question: "5.2 - 2.8 = ؟",
            options: ["2.3", "2.4", "2.5", "2.6"],
            correct: "2.4",
          },
        ],
      },
      unit4: {
        fr: [
          {
            question: "Calcule le périmètre d'un carré de côté 8 cm",
            options: ["16 cm", "24 cm", "32 cm", "64 cm"],
            correct: "32 cm",
          },
          {
            question: "Calcule l'aire d'un rectangle de longueur 12 cm et largeur 5 cm",
            options: ["17 cm²", "34 cm²", "60 cm²", "120 cm²"],
            correct: "60 cm²",
          },
          {
            question: "Un angle de 45° est :",
            options: ["Droit", "Aigu", "Obtus", "Plat"],
            correct: "Aigu",
          },
          {
            question: "Combien mesure un angle droit ?",
            options: ["45°", "90°", "180°", "360°"],
            correct: "90°",
          },
          {
            question: "Le périmètre d'un triangle équilatéral de côté 6 cm est :",
            options: ["12 cm", "18 cm", "24 cm", "36 cm"],
            correct: "18 cm",
          },
          {
            question: "L'aire d'un carré de côté 7 cm est ?",
            options: ["14 cm²", "28 cm²", "49 cm²", "70 cm²"],
            correct: "49 cm²",
          },
          {
            question: "Un angle de 120° est :",
            options: ["Droit", "Aigu", "Obtus", "Plat"],
            correct: "Obtus",
          },
          {
            question: "Le périmètre d'un rectangle de longueur 15 cm et largeur 8 cm est ?",
            options: ["23 cm", "46 cm", "60 cm", "120 cm"],
            correct: "46 cm",
          },
          {
            question: "Pour calculer l'aire d'un triangle, j'utilise la formule :",
            options: ["base × hauteur", "(base × hauteur) ÷ 2", "base + hauteur", "2 × (base + hauteur)"],
            correct: "(base × hauteur) ÷ 2",
          },
          {
            question: "L'aire d'un triangle de base 10 cm et hauteur 6 cm est ?",
            options: ["30 cm²", "60 cm²", "90 cm²", "120 cm²"],
            correct: "30 cm²",
          },
        ],
        ar: [
          {
            question: "احسب محيط مربع ضلعه 8 سم",
            options: ["16 سم", "24 سم", "32 سم", "64 سم"],
            correct: "32 سم",
          },
          {
            question: "احسب مساحة مستطيل طوله 12 سم وعرضه 5 سم",
            options: ["17 سم²", "34 سم²", "60 سم²", "120 سم²"],
            correct: "60 سم²",
          },
          {
            question: "زاوية 45° هي:",
            options: ["قائمة", "حادة", "منفرجة", "مستقيمة"],
            correct: "حادة",
          },
          {
            question: "كم تقيس الزاوية القائمة؟",
            options: ["45°", "90°", "180°", "360°"],
            correct: "90°",
          },
          {
            question: "محيط مثلث متساوي الأضلاع ضلعه 6 سم هو:",
            options: ["12 سم", "18 سم", "24 سم", "36 سم"],
            correct: "18 سم",
          },
          {
            question: "مساحة مربع ضلعه 7 سم هي؟",
            options: ["14 سم²", "28 سم²", "49 سم²", "70 سم²"],
            correct: "49 سم²",
          },
          {
            question: "زاوية 120° هي:",
            options: ["قائمة", "حادة", "منفرجة", "مستقيمة"],
            correct: "منفرجة",
          },
          {
            question: "محيط مستطيل طوله 15 سم وعرضه 8 سم هو؟",
            options: ["23 سم", "46 سم", "60 سم", "120 سم"],
            correct: "46 سم",
          },
          {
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
            question: "مساحة مثلث قاعدته 10 سم وارتفاعه 6 سم هي؟",
            options: ["30 سم²", "60 سم²", "90 سم²", "120 سم²"],
            correct: "30 سم²",
          },
        ],
      },
      unit5: {
        fr: [
          {
            question: "Dans un tableau de proportionnalité, si une grandeur double, l'autre :",
            options: ["Reste la même", "Double aussi", "Se divise par 2", "Triple"],
            correct: "Double aussi",
          },
          {
            question: "Si 3 pommes coûtent 6 euros, combien coûtent 5 pommes ?",
            options: ["8 euros", "9 euros", "10 euros", "12 euros"],
            correct: "10 euros",
          },
          {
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
            question: "Un robinet remplit 12 litres en 3 minutes. Combien de litres en 7 minutes ?",
            options: ["24", "28", "32", "36"],
            correct: "28",
          },
          {
            question: "25% de 200 = ?",
            options: ["25", "50", "75", "100"],
            correct: "50",
          },
          {
            question: "Si 4 kg de pommes coûtent 12 euros, combien coûte 1 kg ?",
            options: ["2 euros", "3 euros", "4 euros", "5 euros"],
            correct: "3 euros",
          },
          {
            question: "Sur une carte à l'échelle 1/50 000, 2 cm représentent :",
            options: ["100 m", "500 m", "1 km", "2 km"],
            correct: "1 km",
          },
          {
            question: "Une voiture roule à 60 km/h. Quelle distance parcourt-elle en 2h30 ?",
            options: ["120 km", "150 km", "180 km", "200 km"],
            correct: "150 km",
          },
          {
            question: "10% de 80 = ?",
            options: ["8", "10", "18", "88"],
            correct: "8",
          },
          {
            question: "Si 6 ouvriers construisent un mur en 8 jours, combien de jours pour 4 ouvriers ?",
            options: ["10", "12", "14", "16"],
            correct: "12",
          },
        ],
        ar: [
          {
            question: "في جدول التناسب، إذا تضاعف مقدار، فإن الآخر:",
            options: ["يبقى كما هو", "يتضاعف أيضاً", "ينقسم على 2", "يتضاعف ثلاث مرات"],
            correct: "يتضاعف أيضاً",
          },
          {
            question: "إذا كانت 3 تفاحات تكلف 6 يورو، كم تكلف 5 تفاحات؟",
            options: ["8 يورو", "9 يورو", "10 يورو", "12 يورو"],
            correct: "10 يورو",
          },
          {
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
            question: "صنبور يملأ 12 لتر في 3 دقائق. كم لتر في 7 دقائق؟",
            options: ["24", "28", "32", "36"],
            correct: "28",
          },
          {
            question: "25% من 200 = ؟",
            options: ["25", "50", "75", "100"],
            correct: "50",
          },
          {
            question: "إذا كانت 4 كغ تفاح تكلف 12 يورو، كم يكلف 1 كغ؟",
            options: ["2 يورو", "3 يورو", "4 يورو", "5 يورو"],
            correct: "3 يورو",
          },
          {
            question: "على خريطة بمقياس 1/50000، 2 سم تمثل:",
            options: ["100 م", "500 م", "1 كم", "2 كم"],
            correct: "1 كم",
          },
          {
            question: "سيارة تسير بسرعة 60 كم/س. أي مسافة تقطع في 2س30د؟",
            options: ["120 كم", "150 كم", "180 كم", "200 كم"],
            correct: "150 كم",
          },
          {
            question: "10% من 80 = ؟",
            options: ["8", "10", "18", "88"],
            correct: "8",
          },
          {
            question: "إذا بنى 6 عمال جداراً في 8 أيام، كم يوم يحتاج 4 عمال؟",
            options: ["10", "12", "14", "16"],
            correct: "12",
          },
        ],
      },
      unit6: {
        fr: [
          {
            question:
              "Marie a 48 euros. Elle achète un livre à 15 euros, un stylo à 8 euros et un cahier à 12 euros. Combien lui reste-t-il ?",
            options: ["10", "11", "12", "13"],
            correct: "13",
          },
          {
            question:
              "Un magasin vend 25 vélos le lundi, 18 le mardi et 32 le mercredi. Combien en a-t-il vendus en 3 jours ?",
            options: ["70", "75", "80", "85"],
            correct: "75",
          },
          {
            question:
              "Paul collectionne des timbres. Il en a 156. Il en achète 24 nouveaux et en donne 38 à son ami. Combien en a-t-il maintenant ?",
            options: ["140", "142", "144", "146"],
            correct: "142",
          },
          {
            question: "Une école a 8 classes de 28 élèves chacune. Combien y a-t-il d'élèves au total ?",
            options: ["216", "220", "224", "228"],
            correct: "224",
          },
          {
            question: "Sophie économise 15 euros par mois. Combien aura-t-elle économisé en 8 mois ?",
            options: ["100", "110", "120", "130"],
            correct: "120",
          },
          {
            question: "Un fermier a 144 œufs. Il les met dans des boîtes de 12. Combien de boîtes peut-il remplir ?",
            options: ["10", "11", "12", "13"],
            correct: "12",
          },
          {
            question:
              "Tom achète 3 paquets de 16 cartes et 2 paquets de 24 cartes. Combien a-t-il de cartes au total ?",
            options: ["90", "92", "94", "96"],
            correct: "96",
          },
          {
            question:
              "Une piscine contient 2 400 litres d'eau. On en vide 675 litres le matin et 425 litres l'après-midi. Combien reste-t-il d'eau ?",
            options: ["1200", "1300", "1400", "1500"],
            correct: "1300",
          },
          {
            question:
              "Un parking a 12 rangées de 15 places chacune. 108 places sont occupées. Combien de places sont libres ?",
            options: ["68", "70", "72", "74"],
            correct: "72",
          },
          {
            question: "Maman achète 5 paquets de 8 yaourts. La famille en mange 23. Combien en reste-t-il ?",
            options: ["15", "16", "17", "18"],
            correct: "17",
          },
        ],
        ar: [
          {
            question: "لدى مريم 48 يورو. اشترت كتاباً بـ 15 يورو وقلماً بـ 8 يورو ودفتراً بـ 12 يورو. كم بقي معها؟",
            options: ["10", "11", "12", "13"],
            correct: "13",
          },
          {
            question: "باع متجر 25 دراجة الاثنين و 18 الثلاثاء و 32 الأربعاء. كم باع في 3 أيام؟",
            options: ["70", "75", "80", "85"],
            correct: "75",
          },
          {
            question: "يجمع بول الطوابع. لديه 156. اشترى 24 جديدة وأعطى 38 لصديقه. كم لديه الآن؟",
            options: ["140", "142", "144", "146"],
            correct: "142",
          },
          {
            question: "في مدرسة 8 فصول من 28 طالب لكل فصل. كم طالب في المجموع؟",
            options: ["216", "220", "224", "228"],
            correct: "224",
          },
          {
            question: "توفر صوفيا 15 يورو شهرياً. كم ستوفر في 8 أشهر؟",
            options: ["100", "110", "120", "130"],
            correct: "120",
          },
          {
            question: "لدى المزارع 144 بيضة. يضعها في علب من 12. كم علبة يمكنه ملؤها؟",
            options: ["10", "11", "12", "13"],
            correct: "12",
          },
          {
            question: "اشترى توم 3 علب من 16 بطاقة و 2 علب من 24 بطاقة. كم بطاقة لديه في المجموع؟",
            options: ["90", "92", "94", "96"],
            correct: "96",
          },
          {
            question: "مسبح يحتوي على 2400 لتر ماء. أفرغنا 675 لتر صباحاً و 425 لتر بعد الظهر. كم بقي من الماء؟",
            options: ["1200", "1300", "1400", "1500"],
            correct: "1300",
          },
          {
            question: "موقف سيارات له 12 صف من 15 مكان لكل صف. 108 أماكن مشغولة. كم مكان فارغ؟",
            options: ["68", "70", "72", "74"],
            correct: "72",
          },
          {
            question: "اشترت الأم 5 علب من 8 لبن. أكلت العائلة 23. كم بقي؟",
            options: ["15", "16", "17", "18"],
            correct: "17",
          },
        ],
      },
    },
    "5": {
      unit1: {
        fr: [
          {
            question: "Calcule : 12 567 + 8 934",
            options: ["21401", "21501", "21601", "21701"],
            correct: "21501",
          },
          {
            question: "Calcule : 15,67 + 23,8",
            options: ["39,37", "39,47", "39,57", "39,67"],
            correct: "39,47",
          },
          {
            question: "Quel est le résultat de 2,5 × 4 ?",
            options: ["8,5", "10", "10,5", "12"],
            correct: "10",
          },
          {
            question: "Calcule : 456,7 - 189,25",
            options: ["267,35", "267,45", "267,55", "267,65"],
            correct: "267,45",
          },
          {
            question: "Dans 45,678, le chiffre des millièmes est :",
            options: ["4", "5", "7", "8"],
            correct: "8",
          },
          {
            question: "Calcule : 3,6 × 2,5",
            options: ["8,5", "9", "9,5", "10"],
            correct: "9",
          },
          {
            question: "Quel nombre est égal à 3 × 10³ ?",
            options: ["30", "300", "3 000", "30 000"],
            correct: "3 000",
          },
          {
            question: "Calcule : 84,6 ÷ 6",
            options: ["13,1", "14,1", "15,1", "16,1"],
            correct: "14,1",
          },
          {
            question: "La racine carrée de 64 est :",
            options: ["6", "7", "8", "9"],
            correct: "8",
          },
          {
            question: "Calcule : 2⁴ (2 puissance 4)",
            options: ["8", "12", "16", "32"],
            correct: "16",
          },
        ],
        ar: [
          {
            question: "احسب: 12567 + 8934",
            options: ["21401", "21501", "21601", "21701"],
            correct: "21501",
          },
          {
            question: "احسب: 15.67 + 23.8",
            options: ["39.37", "39.47", "39.57", "39.67"],
            correct: "39.47",
          },
          {
            question: "ما هو ناتج 2.5 × 4؟",
            options: ["8.5", "10", "10.5", "12"],
            correct: "10",
          },
          {
            question: "احسب: 456.7 - 189.25",
            options: ["267.35", "267.45", "267.55", "267.65"],
            correct: "267.45",
          },
          {
            question: "في 45.678، رقم الأجزاء من الألف هو:",
            options: ["4", "5", "7", "8"],
            correct: "8",
          },
          {
            question: "احسب: 3.6 × 2.5",
            options: ["8.5", "9", "9.5", "10"],
            correct: "9",
          },
          {
            question: "أي رقم يساوي 3 × 10³؟",
            options: ["30", "300", "3000", "30000"],
            correct: "3000",
          },
          {
            question: "احسب: 84.6 ÷ 6",
            options: ["13.1", "14.1", "15.1", "16.1"],
            correct: "14.1",
          },
          {
            question: "الجذر التربيعي لـ 64 هو:",
            options: ["6", "7", "8", "9"],
            correct: "8",
          },
          {
            question: "احسب: 2⁴ (2 أس 4)",
            options: ["8", "12", "16", "32"],
            correct: "16",
          },
        ],
      },
      unit2: {
        fr: [
          {
            question: "Calcule : 3/4 + 1/4",
            options: ["1/4", "2/4", "3/4", "4/4"],
            correct: "4/4",
          },
          {
            question: "Calcule : 5/6 - 2/6",
            options: ["1/6", "2/6", "3/6", "4/6"],
            correct: "3/6",
          },
          {
            question: "Quelle fraction est équivalente à 2/3 ?",
            options: ["4/6", "3/4", "5/7", "6/8"],
            correct: "4/6",
          },
          {
            question: "Calcule : 2/5 + 1/5",
            options: ["1/5", "2/5", "3/5", "4/5"],
            correct: "3/5",
          },
          {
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
            question: "Simplifie : 6/9",
            options: ["1/3", "2/3", "3/3", "6/9"],
            correct: "2/3",
          },
          {
            question: "3/4 de 20 = ?",
            options: ["12", "15", "16", "18"],
            correct: "15",
          },
          {
            question: "Calcule : 7/8 - 3/8",
            options: ["1/8", "2/8", "3/8", "4/8"],
            correct: "4/8",
          },
          {
            question: "Quelle fraction représente 0,25 ?",
            options: ["1/2", "1/3", "1/4", "1/5"],
            correct: "1/4",
          },
          {
            question: "Calcule : 2/3 × 3",
            options: ["2/9", "6/3", "2", "3/2"],
            correct: "6/3",
          },
        ],
        ar: [
          {
            question: "احسب: 3/4 + 1/4",
            options: ["1/4", "2/4", "3/4", "4/4"],
            correct: "4/4",
          },
          {
            question: "احسب: 5/6 - 2/6",
            options: ["1/6", "2/6", "3/6", "4/6"],
            correct: "3/6",
          },
          {
            question: "أي كسر يكافئ 2/3؟",
            options: ["4/6", "3/4", "5/7", "6/8"],
            correct: "4/6",
          },
          {
            question: "احسب: 2/5 + 1/5",
            options: ["1/5", "2/5", "3/5", "4/5"],
            correct: "3/5",
          },
          {
            question: "لجمع 1/3 + 1/4، يجب أن:",
            options: ["أجمع البسطين", "أجد مقام مشترك", "أضرب الكسرين", "أطرحهما"],
            correct: "أجد مقام مشترك",
          },
          {
            question: "بسط: 6/9",
            options: ["1/3", "2/3", "3/3", "6/9"],
            correct: "2/3",
          },
          {
            question: "3/4 من 20 = ؟",
            options: ["12", "15", "16", "18"],
            correct: "15",
          },
          {
            question: "احسب: 7/8 - 3/8",
            options: ["1/8", "2/8", "3/8", "4/8"],
            correct: "4/8",
          },
          {
            question: "أي كسر يمثل 0.25؟",
            options: ["1/2", "1/3", "1/4", "1/5"],
            correct: "1/4",
          },
          {
            question: "احسب: 2/3 × 3",
            options: ["2/9", "6/3", "2", "3/2"],
            correct: "6/3",
          },
        ],
      },
      unit3: {
        fr: [
          {
            question: "Un cube a combien de faces ?",
            options: ["4", "6", "8", "12"],
            correct: "6",
          },
          {
            question: "Calcule le volume d'un cube d'arête 5 cm",
            options: ["25 cm³", "50 cm³", "100 cm³", "125 cm³"],
            correct: "125 cm³",
          },
          {
            question: "Un cylindre a combien de bases ?",
            options: ["1", "2", "3", "4"],
            correct: "2",
          },
          {
            question: "Calcule le volume d'un pavé de longueur 8 cm, largeur 5 cm et hauteur 3 cm",
            options: ["40 cm³", "80 cm³", "120 cm³", "160 cm³"],
            correct: "120 cm³",
          },
          {
            question: "Une pyramide à base carrée a combien de faces ?",
            options: ["4", "5", "6", "8"],
            correct: "5",
          },
          {
            question: "Combien d'arêtes a un cube ?",
            options: ["8", "10", "12", "14"],
            correct: "12",
          },
          {
            question: "Pour construire un angle de 60°, j'utilise :",
            options: ["Une équerre", "Un compas", "Une règle", "Un rapporteur"],
            correct: "Un rapporteur",
          },
          {
            question: "Combien de sommets a une pyramide à base triangulaire ?",
            options: ["3", "4", "5", "6"],
            correct: "4",
          },
          {
            question: "Deux droites parallèles :",
            options: ["Se coupent", "Ne se coupent jamais", "Se coupent à angle droit", "Sont courbes"],
            correct: "Ne se coupent jamais",
          },
          {
            question: "Calcule l'aire d'un disque de rayon 3 cm (π ≈ 3,14)",
            options: ["9,42 cm²", "18,84 cm²", "28,26 cm²", "37,68 cm²"],
            correct: "28,26 cm²",
          },
        ],
        ar: [
          {
            question: "كم وجه للمكعب؟",
            options: ["4", "6", "8", "12"],
            correct: "6",
          },
          {
            question: "احسب حجم مكعب حرفه 5 سم",
            options: ["25 سم³", "50 سم³", "100 سم³", "125 سم³"],
            correct: "125 سم³",
          },
          {
            question: "كم قاعدة للأسطوانة؟",
            options: ["1", "2", "3", "4"],
            correct: "2",
          },
          {
            question: "احسب حجم متوازي مستطيلات طوله 8 سم وعرضه 5 سم وارتفاعه 3 سم",
            options: ["40 سم³", "80 سم³", "120 سم³", "160 سم³"],
            correct: "120 سم³",
          },
          {
            question: "كم وجه للهرم ذو القاعدة المربعة؟",
            options: ["4", "5", "6", "8"],
            correct: "5",
          },
          {
            question: "كم حرف للمكعب؟",
            options: ["8", "10", "12", "14"],
            correct: "12",
          },
          {
            question: "لإنشاء زاوية 60°، أستخدم:",
            options: ["زاوية قائمة", "بركار", "مسطرة", "منقلة"],
            correct: "منقلة",
          },
          {
            question: "كم رأس للهرم ذو القاعدة المثلثية؟",
            options: ["3", "4", "5", "6"],
            correct: "4",
          },
          {
            question: "خطان متوازيان:",
            options: ["يتقاطعان", "لا يتقاطعان أبداً", "يتقاطعان بزاوية قائمة", "منحنيان"],
            correct: "لا يتقاطعان أبداً",
          },
          {
            question: "احسب مساحة دائرة نصف قطرها 3 سم (π ≈ 3.14)",
            options: ["9.42 سم²", "18.84 سم²", "28.26 سم²", "37.68 سم²"],
            correct: "28.26 سم²",
          },
        ],
      },
      unit4: {
        fr: [
          {
            question: "Convertis : 3,5 km = ? m",
            options: ["350", "3500", "35000", "350000"],
            correct: "3500",
          },
          {
            question: "Convertis : 2 500 g = ? kg",
            options: ["0,25", "2,5", "25", "250"],
            correct: "2,5",
          },
          {
            question: "Quelle unité pour mesurer l'aire d'un terrain ?",
            options: ["m", "m²", "m³", "km"],
            correct: "m²",
          },
          {
            question: "Convertis : 4,2 L = ? mL",
            options: ["42", "420", "4200", "42000"],
            correct: "4200",
          },
          {
            question: "1 hectare = ?",
            options: ["100 m²", "1 000 m²", "10 000 m²", "100 000 m²"],
            correct: "10 000 m²",
          },
          {
            question: "Calcule l'aire d'un rectangle de 12,5 m sur 8,4 m",
            options: ["100 m²", "105 m²", "110 m²", "115 m²"],
            correct: "105 m²",
          },
          {
            question: "Le volume se mesure en :",
            options: ["m", "m²", "m³", "kg"],
            correct: "m³",
          },
          {
            question: "Convertis : 3 h 45 min = ? min",
            options: ["180", "210", "225", "240"],
            correct: "225",
          },
          {
            question: "1 m³ = ? L",
            options: ["10 L", "100 L", "1 000 L", "10 000 L"],
            correct: "1 000 L",
          },
          {
            question: "Calcule le volume d'un cube de 6 cm d'arête",
            options: ["36 cm³", "108 cm³", "216 cm³", "432 cm³"],
            correct: "216 cm³",
          },
        ],
        ar: [
          {
            question: "حول: 3.5 كم = ؟ م",
            options: ["350", "3500", "35000", "350000"],
            correct: "3500",
          },
          {
            question: "حول: 2500 غ = ؟ كغ",
            options: ["0.25", "2.5", "25", "250"],
            correct: "2.5",
          },
          {
            question: "أي وحدة لقياس مساحة الأرض؟",
            options: ["م", "م²", "م³", "كم"],
            correct: "م²",
          },
          {
            question: "حول: 4.2 ل = ؟ مل",
            options: ["42", "420", "4200", "42000"],
            correct: "4200",
          },
          {
            question: "1 هكتار = ؟",
            options: ["100 م²", "1000 م²", "10000 م²", "100000 م²"],
            correct: "10000 م²",
          },
          {
            question: "احسب مساحة مستطيل 12.5 م × 8.4 م",
            options: ["100 م²", "105 م²", "110 م²", "115 م²"],
            correct: "105 م²",
          },
          {
            question: "الحجم يُقاس بـ:",
            options: ["م", "م²", "م³", "كغ"],
            correct: "م³",
          },
          {
            question: "حول: 3 س 45 د = ؟ د",
            options: ["180", "210", "225", "240"],
            correct: "225",
          },
          {
            question: "1 م³ = ؟ ل",
            options: ["10 ل", "100 ل", "1000 ل", "10000 ل"],
            correct: "1000 ل",
          },
          {
            question: "احسب حجم مكعب حرفه 6 سم",
            options: ["36 سم³", "108 سم³", "216 سم³", "432 سم³"],
            correct: "216 سم³",
          },
        ],
      },
      unit5: {
        fr: [
          {
            question: "Calcule 25% de 80",
            options: ["10", "15", "20", "25"],
            correct: "20",
          },
          {
            question: "Sur une carte au 1/25 000, 4 cm représentent :",
            options: ["100 m", "1 km", "2,5 km", "10 km"],
            correct: "1 km",
          },
          {
            question: "Une voiture roule à 90 km/h pendant 2h20min. Quelle distance parcourt-elle ?",
            options: ["180 km", "200 km", "210 km", "220 km"],
            correct: "210 km",
          },
          {
            question: "Si 3 kg de pommes coûtent 9 euros, combien coûtent 5 kg ?",
            options: ["12 euros", "15 euros", "18 euros", "21 euros"],
            correct: "15 euros",
          },
          {
            question: "Calcule 15% de 200",
            options: ["20", "25", "30", "35"],
            correct: "30",
          },
          {
            question: "La vitesse moyenne se calcule par :",
            options: ["distance × temps", "distance ÷ temps", "temps ÷ distance", "distance + temps"],
            correct: "distance ÷ temps",
          },
          {
            question: "Un robinet débite 15 L/min. Combien de temps pour remplir un réservoir de 450 L ?",
            options: ["20 min", "25 min", "30 min", "35 min"],
            correct: "30 min",
          },
          {
            question: "50% de 60 = ?",
            options: ["25", "30", "35", "40"],
            correct: "30",
          },
          {
            question: "Sur une carte au 1/50 000, quelle distance réelle représentent 6 cm ?",
            options: ["2 km", "3 km", "4 km", "5 km"],
            correct: "3 km",
          },
          {
            question: "Si 4 ouvriers font un travail en 6 jours, combien de jours pour 3 ouvriers ?",
            options: ["4,5 jours", "6 jours", "8 jours", "12 jours"],
            correct: "8 jours",
          },
        ],
        ar: [
          {
            question: "احسب 25% من 80",
            options: ["10", "15", "20", "25"],
            correct: "20",
          },
          {
            question: "على خريطة بمقياس 1/25000، 4 سم تمثل:",
            options: ["100 م", "1 كم", "2.5 كم", "10 كم"],
            correct: "1 كم",
          },
          {
            question: "سيارة تسير بسرعة 90 كم/س لمدة 2س20د. أي مسافة تقطع؟",
            options: ["180 كم", "200 كم", "210 كم", "220 كم"],
            correct: "210 كم",
          },
          {
            question: "إذا كانت 3 كغ تفاح تكلف 9 يورو، كم تكلف 5 كغ؟",
            options: ["12 يورو", "15 يورو", "18 يورو", "21 يورو"],
            correct: "15 يورو",
          },
          {
            question: "احسب 15% من 200",
            options: ["20", "25", "30", "35"],
            correct: "30",
          },
          {
            question: "السرعة المتوسطة تُحسب بـ:",
            options: ["المسافة × الزمن", "المسافة ÷ الزمن", "الزمن ÷ المسافة", "المسافة + الزمن"],
            correct: "المسافة ÷ الزمن",
          },
          {
            question: "صنبور يتدفق بـ 15 ل/د. كم وقت لملء خزان 450 ل؟",
            options: ["20 د", "25 د", "30 د", "35 د"],
            correct: "30 د",
          },
          {
            question: "50% من 60 = ؟",
            options: ["25", "30", "35", "40"],
            correct: "30",
          },
          {
            question: "على خريطة بمقياس 1/50000، أي مسافة حقيقية تمثل 6 سم؟",
            options: ["2 كم", "3 كم", "4 كم", "5 كم"],
            correct: "3 كم",
          },
          {
            question: "إذا أنجز 4 عمال عملاً في 6 أيام، كم يوم يحتاج 3 عمال؟",
            options: ["4.5 أيام", "6 أيام", "8 أيام", "12 يوم"],
            correct: "8 أيام",
          },
        ],
      },
      unit6: {
        fr: [
          {
            question: "Dans ce tableau, quelle est la moyenne ? [12, 15, 18, 21]",
            options: ["15", "16,5", "17", "18"],
            correct: "16,5",
          },
          {
            question: "Calcule la moyenne de : 14, 16, 12, 18, 20",
            options: ["15", "16", "17", "18"],
            correct: "16",
          },
          {
            question: "Dans la série [5, 7, 9, 11, 13], la médiane est :",
            options: ["7", "8", "9", "10"],
            correct: "9",
          },
          {
            question: "Combien d'élèves ont eu entre 12 et 16 ? [Notes: 10, 12, 14, 15, 16, 18, 20]",
            options: ["2", "3", "4", "5"],
            correct: "4",
          },
          {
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
            question: "Si on lance un dé, quelle est la probabilité d'obtenir un 6 ? (en fraction)",
            options: ["1/2", "1/3", "1/6", "1/12"],
            correct: "1/6",
          },
          {
            question:
              "Dans un sac avec 3 billes rouges et 2 billes bleues, la probabilité de tirer une bille rouge est :",
            options: ["2/5", "3/5", "1/2", "2/3"],
            correct: "3/5",
          },
          {
            question: "Calcule l'étendue de cette série : 8, 12, 15, 20, 25",
            options: ["15", "16", "17", "18"],
            correct: "17",
          },
          {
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
            question: "Dans une classe de 25 élèves, 15 sont des filles. Quel pourcentage représentent les filles ?",
            options: ["50%", "60%", "70%", "80%"],
            correct: "60",
          },
        ],
        ar: [
          {
            question: "في هذا الجدول، ما هو المتوسط؟ [12, 15, 18, 21]",
            options: ["15", "16.5", "17", "18"],
            correct: "16.5",
          },
          {
            question: "احسب متوسط: 14, 16, 12, 18, 20",
            options: ["15", "16", "17", "18"],
            correct: "16",
          },
          {
            question: "في السلسلة [5, 7, 9, 11, 13]، الوسيط هو:",
            options: ["7", "8", "9", "10"],
            correct: "9",
          },
          {
            question: "كم طالب حصل على درجة بين 12 و 16؟ [الدرجات: 10, 12, 14, 15, 16, 18, 20]",
            options: ["2", "3", "4", "5"],
            correct: "4",
          },
          {
            question: "الرسم البياني بالأعمدة يُستخدم لـ:",
            options: ["إظهار التطور", "مقارنة الكميات", "إظهار النسب المئوية", "حساب المتوسطات"],
            correct: "مقارنة الكميات",
          },
          {
            question: "إذا رميت نرداً، ما احتمال الحصول على 6؟ (ككسر)",
            options: ["1/2", "1/3", "1/6", "1/12"],
            correct: "1/6",
          },
          {
            question: "في كيس به 3 كرات حمراء و 2 كرات زرقاء، احتمال سحب كرة حمراء هو:",
            options: ["2/5", "3/5", "1/2", "2/3"],
            correct: "3/5",
          },
          {
            question: "احسب المدى لهذه السلسلة: 8, 12, 15, 20, 25",
            options: ["15", "16", "17", "18"],
            correct: "17",
          },
          {
            question: "الرسم البياني الدائري يُستخدم لـ:",
            options: ["إظهار التطور", "مقارنة الكميات", "إظهار النسب المئوية", "حساب المتوسطات"],
            correct: "إظهار النسب المئوية",
          },
          {
            question: "في فصل من 25 طالب، 15 بنات. أي نسبة مئوية تمثل البنات؟",
            options: ["50%", "60%", "70%", "80%"],
            correct: "60",
          },
        ],
      },
    },
    "6": {
      unit1: {
        fr: [
          {
            question: "Calcule : (-5) + (+8)",
            options: ["-3", "3", "-13", "13"],
            correct: "3",
          },
          {
            question: "Calcule : (-12) - (-7)",
            options: ["-19", "-5", "5", "19"],
            correct: "-5",
          },
          {
            question: "Quel est le résultat de (-3) × (-4) ?",
            options: ["-12", "-7", "7", "12"],
            correct: "12",
          },
          {
            question: "Calcule : 3² + 2³",
            options: ["13", "15", "17", "18"],
            correct: "17",
          },
          {
            question: "√49 = ?",
            options: ["6", "7", "8", "9"],
            correct: "7",
          },
          {
            question: "Calcule : (-6) × (+3)",
            options: ["-18", "-9", "9", "18"],
            correct: "-18",
          },
          {
            question: "5³ = ?",
            options: ["15", "25", "125", "625"],
            correct: "125",
          },
          {
            question: "Calcule : (+15) ÷ (-3)",
            options: ["-5", "5", "-12", "12"],
            correct: "-5",
          },
          {
            question: "√100 = ?",
            options: ["9", "10", "11", "50"],
            correct: "10",
          },
          {
            question: "Calcule : (-8) + (-5) + (+10)",
            options: ["-3", "-23", "3", "23"],
            correct: "-3",
          },
        ],
        ar: [
          {
            question: "احسب: (-5) + (+8)",
            options: ["-3", "3", "-13", "13"],
            correct: "3",
          },
          {
            question: "احسب: (-12) - (-7)",
            options: ["-19", "-5", "5", "19"],
            correct: "-5",
          },
          {
            question: "ما هو ناتج (-3) × (-4)؟",
            options: ["-12", "-7", "7", "12"],
            correct: "12",
          },
          {
            question: "احسب: 3² + 2³",
            options: ["13", "15", "17", "18"],
            correct: "17",
          },
          {
            question: "√49 = ؟",
            options: ["6", "7", "8", "9"],
            correct: "7",
          },
          {
            question: "احسب: (-6) × (+3)",
            options: ["-18", "-9", "9", "18"],
            correct: "-18",
          },
          {
            question: "5³ = ؟",
            options: ["15", "25", "125", "625"],
            correct: "125",
          },
          {
            question: "احسب: (+15) ÷ (-3)",
            options: ["-5", "5", "-12", "12"],
            correct: "-5",
          },
          {
            question: "√100 = ؟",
            options: ["9", "10", "11", "50"],
            correct: "10",
          },
          {
            question: "احسب: (-8) + (-5) + (+10)",
            options: ["-3", "-23", "3", "23"],
            correct: "-3",
          },
        ],
      },
      unit2: {
        fr: [
          {
            question: "Simplifie : 3x + 5x",
            options: ["8", "8x", "15x", "x"],
            correct: "8x",
          },
          {
            question: "Calcule 2x + 3 pour x = 4",
            options: ["9", "10", "11", "12"],
            correct: "11",
          },
          {
            question: "Résous : x + 7 = 12",
            options: ["x = 4", "x = 5", "x = 19", "x = 84"],
            correct: "x = 5",
          },
          {
            question: "Simplifie : 7a - 3a + 2a",
            options: ["4a", "5a", "6a", "7a"],
            correct: "6a",
          },
          {
            question: "Résous : 2x = 14",
            options: ["x = 6", "x = 7", "x = 12", "x = 28"],
            correct: "x = 7",
          },
          {
            question: "Développe : 3(x + 4)",
            options: ["3x + 4", "3x + 7", "3x + 12", "x + 12"],
            correct: "3x + 12",
          },
          {
            question: "Résous : x - 5 = 8",
            options: ["x = 3", "x = 13", "x = -3", "x = 40"],
            correct: "x = 13",
          },
          {
            question: "Calcule 5x - 2 pour x = 3",
            options: ["11", "12", "13", "14"],
            correct: "13",
          },
          {
            question: "Résous : 3x + 6 = 21",
            options: ["x = 5", "x = 7", "x = 9", "x = 15"],
            correct: "x = 5",
          },
          {
            question: "Simplifie : 4y + 3 - 2y + 1",
            options: ["2y + 2", "2y + 4", "6y + 4", "6y + 2"],
            correct: "2y + 4",
          },
        ],
        ar: [
          {
            question: "بسط: 3x + 5x",
            options: ["8", "8x", "15x", "x"],
            correct: "8x",
          },
          {
            question: "احسب 2x + 3 عندما x = 4",
            options: ["9", "10", "11", "12"],
            correct: "11",
          },
          {
            question: "حل: x + 7 = 12",
            options: ["x = 4", "x = 5", "x = 19", "x = 84"],
            correct: "x = 5",
          },
          {
            question: "بسط: 7a - 3a + 2a",
            options: ["4a", "5a", "6a", "7a"],
            correct: "6a",
          },
          {
            question: "حل: 2x = 14",
            options: ["x = 6", "x = 7", "x = 12", "x = 28"],
            correct: "x = 7",
          },
          {
            question: "فك الأقواس: 3(x + 4)",
            options: ["3x + 4", "3x + 7", "3x + 12", "x + 12"],
            correct: "3x + 12",
          },
          {
            question: "حل: x - 5 = 8",
            options: ["x = 3", "x = 13", "x = -3", "x = 40"],
            correct: "x = 13",
          },
          {
            question: "احسب 5x - 2 عندما x = 3",
            options: ["11", "12", "13", "14"],
            correct: "13",
          },
          {
            question: "حل: 3x + 6 = 21",
            options: ["x = 5", "x = 7", "x = 9", "x = 15"],
            correct: "x = 5",
          },
          {
            question: "بسط: 4y + 3 - 2y + 1",
            options: ["2y + 2", "2y + 4", "6y + 4", "6y + 2"],
            correct: "2y + 4",
          },
        ],
      },
      unit3: {
        fr: [
          {
            question: "Calcule la circonférence d'un cercle de rayon 5 cm (π ≈ 3,14)",
            options: ["15,7 cm", "31,4 cm", "47,1 cm", "62,8 cm"],
            correct: "31,4 cm",
          },
          {
            question: "Dans un cercle, un angle au centre qui intercepte un arc de 60° mesure :",
            options: ["30°", "60°", "90°", "120°"],
            correct: "60°",
          },
          {
            question: "Calcule l'aire d'un disque de rayon 4 cm (π ≈ 3,14)",
            options: ["12,56 cm²", "25,12 cm²", "50,24 cm²", "100,48 cm²"],
            correct: "50,24 cm²",
          },
          {
            question: "Un angle inscrit dans un demi-cercle mesure :",
            options: ["45°", "60°", "90°", "180°"],
            correct: "90°",
          },
          {
            question: "Un triangle ABC avec AB = 6 cm, AC = 8 cm et BC = 10 cm est un triangle :",
            options: ["Isocèle", "Équilatéral", "Rectangle", "Quelconque"],
            correct: "Rectangle",
          },
          {
            question: "La somme des angles d'un triangle est :",
            options: ["90°", "180°", "270°", "360°"],
            correct: "180°",
          },
          {
            question: "Dans un triangle rectangle, si un angle mesure 35°, l'autre angle aigu mesure ?",
            options: ["45°", "55°", "65°", "75°"],
            correct: "55°",
          },
          {
            question: "Un polygone régulier à 6 côtés s'appelle :",
            options: ["Pentagone", "Hexagone", "Heptagone", "Octogone"],
            correct: "Hexagone",
          },
          {
            question: "Calcule le périmètre d'un hexagone régulier de côté 7 cm",
            options: ["35 cm", "42 cm", "49 cm", "56 cm"],
            correct: "42 cm",
          },
          {
            question: "Deux angles complémentaires ont pour somme :",
            options: ["90°", "180°", "270°", "360°"],
            correct: "90°",
          },
        ],
        ar: [
          {
            question: "احسب محيط دائرة نصف قطرها 5 سم (π ≈ 3.14)",
            options: ["15.7 سم", "31.4 سم", "47.1 سم", "62.8 سم"],
            correct: "31.4 سم",
          },
          {
            question: "في الدائرة، زاوية مركزية تحصر قوساً 60° تقيس:",
            options: ["30°", "60°", "90°", "120°"],
            correct: "60°",
          },
          {
            question: "احسب مساحة قرص نصف قطره 4 سم (π ≈ 3.14)",
            options: ["12.56 سم²", "25.12 سم²", "50.24 سم²", "100.48 سم²"],
            correct: "50.24 سم²",
          },
          {
            question: "زاوية محيطية في نصف دائرة تقيس:",
            options: ["45°", "60°", "90°", "180°"],
            correct: "90°",
          },
          {
            question: "مثلث ABC حيث AB = 6 سم، AC = 8 سم و BC = 10 سم هو مثلث:",
            options: ["متساوي الساقين", "متساوي الأضلاع", "قائم", "عشوائي"],
            correct: "قائم",
          },
          {
            question: "مجموع زوايا المثلث هو:",
            options: ["90°", "180°", "270°", "360°"],
            correct: "180°",
          },
          {
            question: "في مثلث قائم، إذا كانت زاوية تقيس 35°، فالزاوية الحادة الأخرى تقيس؟",
            options: ["45°", "55°", "65°", "75°"],
            correct: "55°",
          },
          {
            question: "مضلع منتظم له 6 أضلاع يُسمى:",
            options: ["خماسي", "سداسي", "سباعي", "ثماني"],
            correct: "سداسي",
          },
          {
            question: "احسب محيط سداسي منتظم ضلعه 7 سم",
            options: ["35 سم", "42 سم", "49 سم", "56 سم"],
            correct: "42 سم",
          },
          {
            question: "زاويتان متتامتان مجموعهما:",
            options: ["90°", "180°", "270°", "360°"],
            correct: "90°",
          },
        ],
      },
      unit4: {
        fr: [
          {
            question: "Si y = 2x + 3, calcule y pour x = 5",
            options: ["10", "11", "12", "13"],
            correct: "13",
          },
          {
            question: "Une fonction linéaire a pour forme :",
            options: ["y = ax + b", "y = ax", "y = a/x", "y = ax²"],
            correct: "y = ax",
          },
          {
            question: "Dans la fonction y = 3x - 2, quel est le coefficient directeur ?",
            options: ["-2", "2", "3", "-3"],
            correct: "3",
          },
          {
            question: "Le graphique d'une fonction affine est :",
            options: ["Une courbe", "Une droite", "Un cercle", "Une parabole"],
            correct: "Une droite",
          },
          {
            question: "Si f(x) = 4x + 1, calcule f(3)",
            options: ["10", "11", "12", "13"],
            correct: "13",
          },
          {
            question: "Dans y = -2x + 5, l'ordonnée à l'origine est :",
            options: ["-2", "2", "5", "-5"],
            correct: "5",
          },
          {
            question: "Complète le tableau de proportionnalité : x: 2, 4, 6 ; y: 6, ?, 18",
            options: ["9", "10", "12", "15"],
            correct: "12",
          },
          {
            question: "Si deux grandeurs sont proportionnelles, leur graphique est :",
            options: ["Une courbe", "Une droite passant par l'origine", "Un cercle", "Une parabole"],
            correct: "Une droite passant par l'origine",
          },
          {
            question: "Dans une fonction linéaire y = ax, si x = 4 et y = 12, alors a = ?",
            options: ["2", "3", "4", "5"],
            correct: "3",
          },
          {
            question: "Une fonction affine y = ax + b passe par l'origine si :",
            options: ["a = 0", "b = 0", "a = b", "a = -b"],
            correct: "b = 0",
          },
        ],
        ar: [
          {
            question: "إذا كان y = 2x + 3، احسب y عندما x = 5",
            options: ["10", "11", "12", "13"],
            correct: "13",
          },
          {
            question: "الدالة الخطية لها الشكل:",
            options: ["y = ax + b", "y = ax", "y = a/x", "y = ax²"],
            correct: "y = ax",
          },
          {
            question: "في الدالة y = 3x - 2، ما هو المعامل التوجيهي؟",
            options: ["-2", "2", "3", "-3"],
            correct: "3",
          },
          {
            question: "الرسم البياني للدالة التآلفية هو:",
            options: ["منحنى", "خط مستقيم", "دائرة", "قطع مكافئ"],
            correct: "خط مستقيم",
          },
          {
            question: "إذا كان f(x) = 4x + 1، احسب f(3)",
            options: ["10", "11", "12", "13"],
            correct: "13",
          },
          {
            question: "في y = -2x + 5، الإحداثي عند الأصل هو:",
            options: ["-2", "2", "5", "-5"],
            correct: "5",
          },
          {
            question: "أكمل جدول التناسب: x: 2, 4, 6 ; y: 6, ?, 18",
            options: ["9", "10", "12", "15"],
            correct: "12",
          },
          {
            question: "إذا كان مقداران متناسبان، فرسمهما البياني هو:",
            options: ["منحنى", "خط مستقيم يمر بالأصل", "دائرة", "قطع مكافئ"],
            correct: "خط مستقيم يمر بالأصل",
          },
          {
            question: "في دالة خطية y = ax، إذا كان x = 4 و y = 12، فإن a = ؟",
            options: ["2", "3", "4", "5"],
            correct: "3",
          },
          {
            question: "دالة تآلفية y = ax + b تمر بالأصل إذا كان:",
            options: ["a = 0", "b = 0", "a = b", "a = -b"],
            correct: "b = 0",
          },
        ],
      },
      unit5: {
        fr: [
          {
            question: "Calcule l'aire d'un rectangle de longueur 12,5 cm et largeur 8,4 cm",
            options: ["100 cm²", "105 cm²", "110 cm²", "115 cm²"],
            correct: "105 cm²",
          },
          {
            question: "Calcule le volume d'un cylindre de rayon 3 cm et hauteur 10 cm (π ≈ 3,14)",
            options: ["282,6 cm³", "314 cm³", "376,8 cm³", "471 cm³"],
            correct: "282,6 cm³",
          },
          {
            question: "La formule du volume d'une sphère est :",
            options: ["4πr²", "(4/3)πr³", "πr²h", "2πr"],
            correct: "(4/3)πr³",
          },
          {
            question: "Calcule l'aire d'un triangle de base 15 cm et hauteur 8 cm",
            options: ["30 cm²", "60 cm²", "90 cm²", "120 cm²"],
            correct: "60 cm²",
          },
          {
            question: "L'aire d'un parallélogramme se calcule par :",
            options: ["base × hauteur", "(base × hauteur) ÷ 2", "2 × (longueur + largeur)", "côté²"],
            correct: "base × hauteur",
          },
          {
            question: "Calcule le volume d'un cône de rayon 4 cm et hauteur 9 cm (π ≈ 3,14)",
            options: ["113,04 cm³", "150,72 cm³", "188,4 cm³", "226,08 cm³"],
            correct: "150,72 cm³",
          },
          {
            question: "L'aire d'un trapèze se calcule par :",
            options: ["(B + b) × h", "((B + b) × h) ÷ 2", "B × b × h", "2 × (B + b + h)"],
            correct: "((B + b) × h) ÷ 2",
          },
          {
            question: "Calcule l'aire d'un losange de diagonales 12 cm et 8 cm",
            options: ["24 cm²", "48 cm²", "72 cm²", "96 cm²"],
            correct: "48 cm²",
          },
          {
            question: "Le volume d'un prisme se calcule par :",
            options: ["Aire de base × hauteur", "Périmètre × hauteur", "Aire totale ÷ 2", "Diagonale × hauteur"],
            correct: "Aire de base × hauteur",
          },
          {
            question: "Calcule le volume d'une pyramide de base carrée (côté 6 cm) et hauteur 8 cm",
            options: ["48 cm³", "96 cm³", "144 cm³", "192 cm³"],
            correct: "96 cm³",
          },
        ],
        ar: [
          {
            question: "احسب مساحة مستطيل طوله 12.5 سم وعرضه 8.4 سم",
            options: ["100 سم²", "105 سم²", "110 سم²", "115 سم²"],
            correct: "105 سم²",
          },
          {
            question: "احسب حجم أسطوانة نصف قطرها 3 سم وارتفاعها 10 سم (π ≈ 3.14)",
            options: ["282.6 سم³", "314 سم³", "376.8 سم³", "471 سم³"],
            correct: "282.6 سم³",
          },
          {
            question: "قانون حجم الكرة هو:",
            options: ["4πr²", "(4/3)πr³", "πr²h", "2πr"],
            correct: "(4/3)πr³",
          },
          {
            question: "احسب مساحة مثلث قاعدته 15 سم وارتفاعه 8 سم",
            options: ["30 سم²", "60 سم²", "90 سم²", "120 سم²"],
            correct: "60 سم²",
          },
          {
            question: "مساحة متوازي الأضلاع تُحسب بـ:",
            options: ["القاعدة × الارتفاع", "(القاعدة × الارتفاع) ÷ 2", "2 × (الطول + العرض)", "الضلع²"],
            correct: "القاعدة × الارتفاع",
          },
          {
            question: "احسب حجم مخروط نصف قطره 4 سم وارتفاعه 9 سم (π ≈ 3.14)",
            options: ["113.04 سم³", "150.72 سم³", "188.4 سم³", "226.08 سم³"],
            correct: "150.72 سم³",
          },
          {
            question: "مساحة شبه المنحرف تُحسب بـ:",
            options: ["(B + b) × h", "((B + b) × h) ÷ 2", "B × b × h", "2 × (B + b + h)"],
            correct: "((B + b) × h) ÷ 2",
          },
          {
            question: "احسب مساحة معين قطراه 12 سم و 8 سم",
            options: ["24 سم²", "48 سم²", "72 سم²", "96 سم²"],
            correct: "48 سم²",
          },
          {
            question: "حجم المنشور يُحسب بـ:",
            options: ["مساحة القاعدة × الارتفاع", "المحيط × الارتفاع", "المساحة الكلية ÷ 2", "القطر × الارتفاع"],
            correct: "مساحة القاعدة × الارتفاع",
          },
          {
            question: "احسب حجم هرم قاعدته مربعة (الضلع 6 سم) وارتفاعه 8 سم",
            options: ["48 سم³", "96 سم³", "144 سم³", "192 سم³"],
            correct: "96 سم³",
          },
        ],
      },
      unit6: {
        fr: [
          {
            question: "Calcule la moyenne de cette série : 12, 15, 18, 20, 25",
            options: ["16", "17", "18", "19"],
            correct: "18",
          },
          {
            question: "Dans la série [8, 10, 12, 14, 16], la médiane est :",
            options: ["10", "11", "12", "13"],
            correct: "12",
          },
          {
            question: "Calcule l'étendue de : 5, 12, 8, 20, 15, 3",
            options: ["15", "16", "17", "18"],
            correct: "17",
          },
          {
            question: "La probabilité d'obtenir pile en lançant une pièce est :",
            options: ["0", "1/4", "1/2", "1"],
            correct: "1/2",
          },
          {
            question:
              "Dans un sac avec 5 billes rouges, 3 billes bleues et 2 billes vertes, quelle est la probabilité de tirer une bille rouge ? (en fraction)",
            options: ["1/10", "2/10", "3/10", "5/10"],
            correct: "5/10",
          },
          {
            question: "Un événement certain a une probabilité de :",
            options: ["0", "0,5", "1", "2"],
            correct: "1",
          },
          {
            question: "Si on lance un dé 60 fois, combien de fois peut-on s'attendre à obtenir un 6 ?",
            options: ["5", "10", "15", "20"],
            correct: "10",
          },
          {
            question: "La somme de toutes les probabilités d'une expérience aléatoire est :",
            options: ["0", "0,5", "1", "Variable"],
            correct: "1",
          },
          {
            question:
              "Dans une classe de 30 élèves, 18 sont des filles. Quelle est la probabilité qu'un élève choisi au hasard soit une fille ? (en décimal)",
            options: ["0,5", "0,6", "0,7", "0,8"],
            correct: "0,6",
          },
          {
            question: "Un événement impossible a une probabilité de :",
            options: ["0", "0,5", "1", "-1"],
            correct: "0",
          },
        ],
        ar: [
          {
            question: "في هذا الجدول، ما هو المتوسط؟ [12, 15, 18, 21]",
            options: ["16", "17", "18", "19"],
            correct: "18",
          },
          {
            question: "احسب متوسط: 14, 16, 12, 18, 20",
            options: ["15", "16", "17", "18"],
            correct: "16",
          },
          {
            question: "في السلسلة [8, 10, 12, 14, 16]، الوسيط هو:",
            options: ["10", "11", "12", "13"],
            correct: "12",
          },
          {
            question: "احسب المدى لـ: 5, 12, 8, 20, 15, 3",
            options: ["15", "16", "17", "18"],
            correct: "17",
          },
          {
            question: "احتمال الحصول على وجه عند رمي عملة هو:",
            options: ["0", "1/4", "1/2", "1"],
            correct: "1/2",
          },
          {
            question: "في كيس به 5 كرات حمراء و 3 كرات زرقاء و 2 كرات خضراء، ما احتمال سحب كرة حمراء؟ (ككسر)",
            options: ["1/10", "2/10", "3/10", "5/10"],
            correct: "5/10",
          },
          {
            question: "حدث مؤكد له احتمال:",
            options: ["0", "0.5", "1", "2"],
            correct: "1",
          },
          {
            question: "إذا رميت نرداً 60 مرة، كم مرة يمكن توقع الحصول على 6؟",
            options: ["5", "10", "15", "20"],
            correct: "10",
          },
          {
            question: "مجموع جميع احتماليات تجربة عشوائية هو:",
            options: ["0", "0.5", "1", "متغير"],
            correct: "1",
          },
          {
            question: "في فصل من 30 طالب، 18 بنات. ما احتمال أن يكون طالب مختار عشوائياً بنت؟ (كعدد عشري)",
            options: ["0.5", "0.6", "0.7", "0.8"],
            correct: "0.6",
          },
          {
            question: "حدث مستحيل له احتمال:",
            options: ["0", "0.5", "1", "-1"],
            correct: "0",
          },
        ],
      },
    },
  }

  const generateQuestions = () => {
    const gradeQuiz = quizByUnit[student.grade as keyof typeof quizByUnit]
    if (gradeQuiz && gradeQuiz[unitId as keyof typeof gradeQuiz]) {
      const unitQuiz = gradeQuiz[unitId as keyof typeof gradeQuiz]
      if (unitQuiz[student.language]) {
        setQuestions(unitQuiz[student.language])
      }
    }
  }

  useEffect(() => {
    generateQuestions()
  }, [student.grade, student.language, unitId])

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
      setTimeLeft(20)
      setTimerActive(true)
    } else {
      setGameComplete(true)
      
      // Sauvegarder le résultat dans la base de données
      const result = {
        gameType: `Quiz ${unitId}`,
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
    setSelectedAnswer(null)
    setShowResult(false)
    setGameComplete(false)
    setTimeLeft(20)
    setTimerActive(true)
    generateQuestions()
  }

  if (questions.length === 0) {
    return <div>Chargement du quiz...</div>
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
            {Number.parseInt(student.grade) <= 2 ? (
              <>
                <span className="text-4xl animate-pulse">🐱</span>
                <span className="text-4xl animate-bounce">🐶</span>
                <span className="text-4xl animate-pulse">🦊</span>
              </>
            ) : (
              <>
                <span className="text-4xl animate-pulse">🧠</span>
                <span className="text-4xl animate-bounce">⚡</span>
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
                Caméra active pour assurer l'intégrité du quiz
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
      <Card className="bg-gradient-to-r from-green-500 to-blue-600 text-white">
        <CardContent className="p-6">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold mb-2 flex items-center">
                <Brain className="w-8 h-8 mr-3" />
                {t.title} - {unitId.toUpperCase()}
              </h2>
              <p className="text-green-100">
                {t.question} {currentQuestion + 1} {t.of} {questions.length}
              </p>
            </div>
            <div className="text-right">
              <div className="flex items-center space-x-4">
                <div>
                  <p className="text-green-100">{t.score}</p>
                  <p className="text-2xl font-bold">{score}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <Timer className="w-5 h-5" />
                  <div>
                    <p className="text-green-100 text-sm">{t.timeLeft}</p>
                    <p className={`text-xl font-bold ${timeLeft <= 5 ? "text-red-300" : ""}`}>
                      {timeLeft}
                      {t.seconds}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex space-x-2 mt-4">
            <Progress value={((currentQuestion + 1) / questions.length) * 100} className="flex-1 bg-green-400" />
            <Progress value={(timeLeft / 20) * 100} className="w-20 bg-green-400" />
          </div>
        </CardContent>
      </Card>

      {/* Question */}
      <Card>
        <CardHeader>
          <CardTitle className="text-center text-purple-900 text-2xl">{currentQ.question}</CardTitle>
        </CardHeader>
        <CardContent className="text-center space-y-6">
          {/* Answer Options */}
          <div className="grid grid-cols-2 gap-4">
            {currentQ.options.map((option: string, index: number) => (
              <Button
                key={option}
                variant={selectedAnswer === option ? "default" : "outline"}
                size="lg"
                onClick={() => !showResult && handleAnswer(option)}
                disabled={showResult || timeLeft === 0}
                className={`text-2xl h-20 ${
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
