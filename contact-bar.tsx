"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Phone, Mail, MessageCircle } from "lucide-react"

interface ContactBarProps {
  language: "fr" | "ar"
}

export default function ContactBar({ language }: ContactBarProps) {
  const translations = {
    fr: {
      contact: "Contact",
      phone: "Téléphone",
      email: "Email",
      support: "Support technique disponible",
    },
    ar: {
      contact: "اتصل بنا",
      phone: "الهاتف",
      email: "البريد الإلكتروني",
      support: "الدعم الفني متاح",
    },
  }

  const t = translations[language]

  return (
    <Card className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white border-0 mb-6">
      <CardContent className="p-4">
        <div className="flex flex-col md:flex-row items-center justify-between space-y-2 md:space-y-0">
          <div className="flex items-center space-x-2">
            <MessageCircle className="w-5 h-5" />
            <span className="font-medium">{t.support}</span>
          </div>

          <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6">
            <div className="flex items-center space-x-2">
              <Phone className="w-4 h-4" />
              <span className="text-sm">Walid Miladi: +216 52 952 877</span>
            </div>

            <div className="flex items-center space-x-2">
              <Mail className="w-4 h-4" />
              <span className="text-sm">wmiladi@gmail.com</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
