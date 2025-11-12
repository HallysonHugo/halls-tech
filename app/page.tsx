// app/page.tsx
"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PhoneIcon } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex flex-col items-center justify-center p-6">
      <Card className="max-w-md w-full text-center shadow-lg border border-gray-200">
        <CardContent className="p-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Halls Tech</h1>
          <p className="text-gray-500 mb-4">Desenvolvimento de sistemas e soluções digitais</p>
          <div className="border-t border-gray-200 my-4"></div>

          <div className="text-left space-y-2">
            <p><strong>Empresa Individual</strong></p>
            <p>CNPJ: 53.799.031/0001-10</p>
            <p>
              Halls Tech é uma empresa especializada em desenvolvimento de
              sistemas, aplicações web e integrações personalizadas.
            </p>
          </div>

          <div className="border-t border-gray-200 my-4"></div>

          <div className="flex items-center justify-center gap-2 text-gray-700">
            <PhoneIcon className="w-4 h-4" />
            <span>(69) 9 9391-9346</span>
          </div>

          <Button
            className="mt-6 bg-gray-900 text-white hover:bg-gray-800"
            onClick={() => (window.location.href = 'https://wa.me/556993919346')}
          >
            Falar pelo WhatsApp
          </Button>
        </CardContent>
      </Card>

      <footer className="text-xs text-gray-400 mt-8">
        © {new Date().getFullYear()} Halls Tech — Todos os direitos reservados
      </footer>
    </main>
  );
}
