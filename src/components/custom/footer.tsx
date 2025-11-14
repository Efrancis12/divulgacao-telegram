"use client";

import Link from "next/link";
import { Send, Mail, FileText } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo e Descrição */}
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600">
                <Send className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-white">
                MegaLinksPro
              </span>
            </Link>
            <p className="text-sm text-gray-400 max-w-md">
              A melhor plataforma para divulgar seus grupos e canais do Telegram.
              Alcance milhares de pessoas e faça sua comunidade crescer!
            </p>
          </div>

          {/* Links Rápidos */}
          <div>
            <h3 className="text-white font-semibold mb-4">Links Rápidos</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="text-sm hover:text-blue-400 transition-colors"
                >
                  Início
                </Link>
              </li>
              <li>
                <Link
                  href="/grupos"
                  className="text-sm hover:text-blue-400 transition-colors"
                >
                  Todos os Grupos
                </Link>
              </li>
              <li>
                <Link
                  href="/planos"
                  className="text-sm hover:text-blue-400 transition-colors"
                >
                  Planos e Preços
                </Link>
              </li>
              <li>
                <Link
                  href="/enviar"
                  className="text-sm hover:text-blue-400 transition-colors"
                >
                  Cadastrar Grupo
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-white font-semibold mb-4">Legal</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/termos"
                  className="text-sm hover:text-blue-400 transition-colors flex items-center"
                >
                  <FileText className="w-4 h-4 mr-2" />
                  Termos de Uso
                </Link>
              </li>
              <li>
                <Link
                  href="/privacidade"
                  className="text-sm hover:text-blue-400 transition-colors flex items-center"
                >
                  <FileText className="w-4 h-4 mr-2" />
                  Política de Privacidade
                </Link>
              </li>
              <li>
                <a
                  href="mailto:contato@megalinkspro.com"
                  className="text-sm hover:text-blue-400 transition-colors flex items-center"
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Contato
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()} MegaLinksPro. Todos os direitos
            reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
