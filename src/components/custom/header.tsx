"use client";

import Link from "next/link";
import { Send, Users, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600">
              <Send className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              MegaLinksPro
            </span>
          </Link>

          <nav className="hidden md:flex items-center space-x-6">
            <Link
              href="/"
              className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors"
            >
              Início
            </Link>
            <Link
              href="/grupos"
              className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors"
            >
              Todos os Grupos
            </Link>
            <Link
              href="/planos"
              className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors"
            >
              Planos
            </Link>
            <Link
              href="/painel"
              className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors"
            >
              Meu Painel
            </Link>
          </nav>

          <div className="flex items-center space-x-4">
            <Link href="/enviar">
              <Button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700">
                <Users className="w-4 h-4 mr-2" />
                Cadastrar Grupo
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
