"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import {
  BookOpen,
  Clock,
  ArrowLeft,
  ArrowRight,
  Check,
  AlertCircle,
  Trophy,
  RotateCcw,
  Home,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { CornerOrnament, OrnamentDivider } from "@/components/islamic-decorations"

interface Question {
  id: number
  surah: string
  ayat: string
  question: string
  options: string[]
  correctAnswer: number
}

const questions: Question[] = [
  {
    id: 1,
    surah: "Al-Fatihah",
    ayat: "1-3",
    question: 'Lanjutkan ayat berikut: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ..."',
    options: [
      "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
      "مَالِكِ يَوْمِ الدِّينِ",
      "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ",
      "الرَّحْمَٰنِ الرَّحِيمِ",
    ],
    correctAnswer: 0,
  },
  {
    id: 2,
    surah: "Al-Ikhlas",
    ayat: "1-2",
    question: 'Lanjutkan ayat berikut: "قُلْ هُوَ اللَّهُ أَحَدٌ ..."',
    options: [
      "لَمْ يَلِدْ وَلَمْ يُولَدْ",
      "اللَّهُ الصَّمَدُ",
      "وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ",
      "أَعُوذُ بِرَبِّ الْفَلَقِ",
    ],
    correctAnswer: 1,
  },
  {
    id: 3,
    surah: "An-Nas",
    ayat: "1-2",
    question: 'Lanjutkan ayat berikut: "قُلْ أَعُوذُ بِرَبِّ النَّاسِ ..."',
    options: [
      "مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ",
      "مَلِكِ النَّاسِ",
      "إِلَٰهِ النَّاسِ",
      "الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ",
    ],
    correctAnswer: 1,
  },
  {
    id: 4,
    surah: "Al-Falaq",
    ayat: "3-4",
    question: 'Sebutkan ayat setelah: "وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ ..."',
    options: [
      "وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ",
      "وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ",
      "مِن شَرِّ مَا خَلَقَ",
      "قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ",
    ],
    correctAnswer: 1,
  },
  {
    id: 5,
    surah: "Al-Kafirun",
    ayat: "5-6",
    question: 'Lengkapi ayat terakhir: "لَكُمْ دِينُكُمْ ..."',
    options: [
      "وَأَنتُمْ بَرِيئُونَ",
      "وَلِيَ دِينِ",
      "لَا أَعْبُدُ مَا تَعْبُدُونَ",
      "وَلَا أَنَا عَابِدٌ مَّا عَبَدتُّمْ",
    ],
    correctAnswer: 1,
  },
]

export default function ExamPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<(number | null)[]>(
    new Array(questions.length).fill(null)
  )
  const [timeLeft, setTimeLeft] = useState(600) // 10 minutes
  const [examFinished, setExamFinished] = useState(false)
  const [showResults, setShowResults] = useState(false)

  useEffect(() => {
    if (!examFinished && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1)
      }, 1000)
      return () => clearInterval(timer)
    } else if (timeLeft === 0) {
      handleFinishExam()
    }
  }, [timeLeft, examFinished])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  const handleAnswer = (value: string) => {
    const newAnswers = [...answers]
    newAnswers[currentQuestion] = parseInt(value)
    setAnswers(newAnswers)
  }

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1)
    }
  }

  const handlePrev = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1)
    }
  }

  const handleFinishExam = () => {
    setExamFinished(true)
    setShowResults(true)
  }

  const calculateScore = () => {
    let correct = 0
    answers.forEach((answer, index) => {
      if (answer === questions[index].correctAnswer) {
        correct++
      }
    })
    return {
      correct,
      total: questions.length,
      percentage: Math.round((correct / questions.length) * 100),
    }
  }

  const handleRestart = () => {
    setCurrentQuestion(0)
    setAnswers(new Array(questions.length).fill(null))
    setTimeLeft(600)
    setExamFinished(false)
    setShowResults(false)
  }

  const progress = ((currentQuestion + 1) / questions.length) * 100
  const answeredCount = answers.filter((a) => a !== null).length

  // Results Screen
  if (showResults) {
    const score = calculateScore()
    const isPassing = score.percentage >= 70

    return (
      <div className="min-h-screen bg-background islamic-pattern">
        <div className="absolute inset-0 bg-background/95" />
        
        <div className="relative z-10 container mx-auto px-4 py-12 max-w-2xl">
          <Card className="relative overflow-hidden">
            {/* Corner Ornaments */}
            <CornerOrnament position="top-left" className="absolute top-4 left-4" />
            <CornerOrnament position="top-right" className="absolute top-4 right-4" />
            
            <CardContent className="p-8 md:p-12 text-center">
              {/* Trophy Icon */}
              <div
                className={cn(
                  "w-24 h-24 rounded-full mx-auto mb-6 flex items-center justify-center",
                  isPassing ? "bg-primary/10" : "bg-destructive/10"
                )}
              >
                <Trophy
                  className={cn(
                    "w-12 h-12",
                    isPassing ? "text-primary" : "text-destructive"
                  )}
                />
              </div>

              {/* Result Message */}
              <h1 className="font-serif text-3xl font-semibold text-foreground mb-2">
                {isPassing ? "Alhamdulillah!" : "Terus Belajar!"}
              </h1>
              <p className="text-muted-foreground mb-8">
                {isPassing
                  ? "Hafalan Anda sangat baik. Pertahankan!"
                  : "Jangan menyerah, terus muraja'ah hafalan Anda."}
              </p>

              <OrnamentDivider className="mb-8" />

              {/* Score Display */}
              <div className="bg-muted rounded-2xl p-8 mb-8">
                <p className="text-sm text-muted-foreground mb-2">Nilai Akhir</p>
                <p className="font-serif text-6xl font-semibold text-foreground">
                  {score.percentage}
                  <span className="text-2xl text-muted-foreground">%</span>
                </p>
                <div className="flex items-center justify-center gap-6 mt-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-primary" />
                    <span className="text-foreground">Benar: {score.correct}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-destructive" />
                    <span className="text-foreground">
                      Salah: {score.total - score.correct}
                    </span>
                  </div>
                </div>
              </div>

              {/* Answer Review */}
              <div className="text-left mb-8">
                <h3 className="font-semibold text-foreground mb-4">Rincian Jawaban</h3>
                <div className="space-y-3">
                  {questions.map((q, index) => {
                    const isCorrect = answers[index] === q.correctAnswer
                    return (
                      <div
                        key={q.id}
                        className={cn(
                          "flex items-center justify-between p-3 rounded-lg",
                          isCorrect ? "bg-primary/5" : "bg-destructive/5"
                        )}
                      >
                        <span className="text-sm text-foreground">
                          {index + 1}. {q.surah} ({q.ayat})
                        </span>
                        <Badge
                          variant={isCorrect ? "default" : "destructive"}
                          className={isCorrect ? "bg-primary" : ""}
                        >
                          {isCorrect ? "Benar" : "Salah"}
                        </Badge>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={handleRestart}
                >
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Ulangi Ujian
                </Button>
                <Link href="/dashboard" className="flex-1">
                  <Button className="w-full bg-primary hover:bg-primary/90">
                    <Home className="w-4 h-4 mr-2" />
                    Kembali ke Dashboard
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  // Exam Screen
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Link href="/dashboard">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Keluar
                </Button>
              </Link>
              <div className="hidden sm:block">
                <h1 className="font-semibold text-foreground">Ujian Juz 30</h1>
                <p className="text-xs text-muted-foreground">
                  {answeredCount} dari {questions.length} terjawab
                </p>
              </div>
            </div>

            {/* Timer */}
            <div
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-full",
                timeLeft < 60 ? "bg-destructive/10 text-destructive" : "bg-muted"
              )}
            >
              <Clock className="w-4 h-4" />
              <span className="font-mono font-semibold">{formatTime(timeLeft)}</span>
            </div>
          </div>

          {/* Progress Bar */}
          <Progress value={progress} className="h-1" />
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-3xl">
        {/* Question Navigation */}
        <div className="flex flex-wrap gap-2 mb-8 justify-center">
          {questions.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentQuestion(index)}
              className={cn(
                "w-10 h-10 rounded-lg text-sm font-medium transition-colors",
                currentQuestion === index
                  ? "bg-primary text-primary-foreground"
                  : answers[index] !== null
                  ? "bg-primary/20 text-primary"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              )}
            >
              {index + 1}
            </button>
          ))}
        </div>

        {/* Question Card */}
        <Card className="card-premium">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <Badge variant="secondary" className="bg-muted">
                <BookOpen className="w-3 h-3 mr-1" />
                {questions[currentQuestion].surah}
              </Badge>
              <span className="text-sm text-muted-foreground">
                Ayat {questions[currentQuestion].ayat}
              </span>
            </div>
            <CardTitle className="font-serif text-xl mt-4 text-foreground leading-relaxed">
              Soal {currentQuestion + 1}: {questions[currentQuestion].question}
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-6">
            <RadioGroup
              value={answers[currentQuestion]?.toString() ?? ""}
              onValueChange={handleAnswer}
              className="space-y-3"
            >
              {questions[currentQuestion].options.map((option, index) => (
                <div
                  key={index}
                  className={cn(
                    "flex items-center space-x-3 p-4 rounded-lg border transition-colors cursor-pointer",
                    answers[currentQuestion] === index
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/30 hover:bg-muted/50"
                  )}
                >
                  <RadioGroupItem
                    value={index.toString()}
                    id={`option-${index}`}
                  />
                  <Label
                    htmlFor={`option-${index}`}
                    className="flex-1 cursor-pointer text-foreground text-lg leading-relaxed font-arabic"
                    dir="rtl"
                  >
                    {option}
                  </Label>
                </div>
              ))}
            </RadioGroup>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between pt-4 border-t border-border">
              <Button
                variant="outline"
                onClick={handlePrev}
                disabled={currentQuestion === 0}
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Sebelumnya
              </Button>

              {currentQuestion === questions.length - 1 ? (
                <Button
                  onClick={handleFinishExam}
                  className="bg-primary hover:bg-primary/90"
                  disabled={answeredCount < questions.length}
                >
                  <Check className="w-4 h-4 mr-2" />
                  Selesai
                </Button>
              ) : (
                <Button onClick={handleNext}>
                  Selanjutnya
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Warning if not all answered */}
        {answeredCount < questions.length && currentQuestion === questions.length - 1 && (
          <div className="mt-4 p-4 bg-destructive/10 rounded-lg flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-destructive mt-0.5" />
            <div>
              <p className="font-medium text-destructive">Belum Semua Terjawab</p>
              <p className="text-sm text-destructive/80">
                Masih ada {questions.length - answeredCount} soal yang belum dijawab.
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
