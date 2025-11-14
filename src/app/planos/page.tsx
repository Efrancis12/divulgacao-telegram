"use client";

import { useState } from "react";
import Link from "next/link";
import Header from "@/components/custom/header";
import Footer from "@/components/custom/footer";
import { Button } from "@/components/ui/button";
import { PLANS } from "@/lib/constants";
import { Check, Crown, Star, Zap, Sparkles } from "lucide-react";

export default function PlanosPage() {
  const [billingCycle, setBillingCycle] = useState<"monthly">("monthly");

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Header />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center px-4 py-2 bg-blue-100 rounded-full mb-4">
            <Sparkles className="w-4 h-4 mr-2 text-blue-600" />
            <span className="text-sm font-semibold text-blue-600">
              7 dias grátis para testar!
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Planos e Preços
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Escolha o melhor plano para divulgar seu grupo ou canal do Telegram
          </p>
        </div>

        {/* Grid de Planos */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
          {/* Plano Básico */}
          <div className="bg-white rounded-2xl shadow-lg border-2 border-gray-200 p-8 hover:border-blue-300 transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center">
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mr-3">
                  <Zap className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Básico</h3>
              </div>
            </div>

            <div className="mb-6">
              <div className="flex items-baseline">
                <span className="text-4xl font-bold text-gray-900">
                  R$ 9,90
                </span>
                <span className="text-gray-600 ml-2">/mês</span>
              </div>
            </div>

            <p className="text-gray-600 mb-6">
              Perfeito para começar a divulgar seu grupo
            </p>

            <ul className="space-y-3 mb-8">
              <li className="flex items-start">
                <Check className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                <span className="text-gray-700">
                  Anúncio ativo por 30 dias
                </span>
              </li>
              <li className="flex items-start">
                <Check className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                <span className="text-gray-700">
                  Aparece na listagem geral
                </span>
              </li>
              <li className="flex items-start">
                <Check className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                <span className="text-gray-700">
                  Página individual do grupo
                </span>
              </li>
              <li className="flex items-start">
                <Check className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                <span className="text-gray-700">Suporte por email</span>
              </li>
            </ul>

            <Link href="/pagamento?plano=basico">
              <Button className="w-full" size="lg" variant="outline">
                Escolher Básico
              </Button>
            </Link>
          </div>

          {/* Plano Destaque */}
          <div className="bg-white rounded-2xl shadow-xl border-2 border-purple-500 p-8 relative transform md:scale-105 hover:border-purple-600 transition-all duration-300">
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
              <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                MAIS POPULAR
              </span>
            </div>

            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center mr-3">
                  <Star className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Destaque</h3>
              </div>
            </div>

            <div className="mb-6">
              <div className="flex items-baseline">
                <span className="text-4xl font-bold text-gray-900">
                  R$ 19,90
                </span>
                <span className="text-gray-600 ml-2">/mês</span>
              </div>
            </div>

            <p className="text-gray-600 mb-6">
              Destaque seu grupo no topo da categoria
            </p>

            <ul className="space-y-3 mb-8">
              <li className="flex items-start">
                <Check className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                <span className="text-gray-700">
                  Tudo do plano Básico
                </span>
              </li>
              <li className="flex items-start">
                <Check className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                <span className="text-gray-700 font-semibold">
                  Aparece no topo da categoria
                </span>
              </li>
              <li className="flex items-start">
                <Check className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                <span className="text-gray-700 font-semibold">
                  Selo "Destaque"
                </span>
              </li>
              <li className="flex items-start">
                <Check className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                <span className="text-gray-700">3x mais visualizações</span>
              </li>
            </ul>

            <Link href="/pagamento?plano=destaque">
              <Button
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
                size="lg"
              >
                Escolher Destaque
              </Button>
            </Link>
          </div>

          {/* Plano Premium */}
          <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-2xl shadow-lg border-2 border-yellow-400 p-8 hover:border-yellow-500 transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center mr-3">
                  <Crown className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Premium</h3>
              </div>
            </div>

            <div className="mb-6">
              <div className="flex items-baseline">
                <span className="text-4xl font-bold text-gray-900">
                  R$ 49,90
                </span>
                <span className="text-gray-600 ml-2">/mês</span>
              </div>
            </div>

            <p className="text-gray-600 mb-6">
              Máxima visibilidade para seu grupo
            </p>

            <ul className="space-y-3 mb-8">
              <li className="flex items-start">
                <Check className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                <span className="text-gray-700">
                  Tudo do plano Destaque
                </span>
              </li>
              <li className="flex items-start">
                <Check className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                <span className="text-gray-700 font-semibold">
                  Primeira posição do site
                </span>
              </li>
              <li className="flex items-start">
                <Check className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                <span className="text-gray-700 font-semibold">
                  Selo "Premium" dourado
                </span>
              </li>
              <li className="flex items-start">
                <Check className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                <span className="text-gray-700">10x mais visualizações</span>
              </li>
              <li className="flex items-start">
                <Check className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                <span className="text-gray-700">Suporte prioritário</span>
              </li>
            </ul>

            <Link href="/pagamento?plano=premium">
              <Button
                className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600"
                size="lg"
              >
                Escolher Premium
              </Button>
            </Link>
          </div>
        </div>

        {/* FAQ */}
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">
            Perguntas Frequentes
          </h2>

          <div className="space-y-6">
            <div className="bg-white rounded-lg p-6 shadow-md">
              <h3 className="font-semibold text-gray-900 mb-2">
                Como funciona o período grátis?
              </h3>
              <p className="text-gray-600">
                Ao cadastrar seu grupo, você tem 7 dias grátis para testar a
                plataforma. Após esse período, você pode escolher um dos nossos
                planos para continuar divulgando.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-md">
              <h3 className="font-semibold text-gray-900 mb-2">
                Posso cancelar a qualquer momento?
              </h3>
              <p className="text-gray-600">
                Sim! Você pode cancelar seu plano a qualquer momento. Seu
                anúncio continuará ativo até o final do período pago.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-md">
              <h3 className="font-semibold text-gray-900 mb-2">
                Quais formas de pagamento são aceitas?
              </h3>
              <p className="text-gray-600">
                Aceitamos pagamento via PIX, cartão de crédito (Mercado Pago) e
                PayPal.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-md">
              <h3 className="font-semibold text-gray-900 mb-2">
                O que acontece quando meu anúncio expira?
              </h3>
              <p className="text-gray-600">
                Você receberá um email 3 dias antes da expiração. Após expirar,
                seu anúncio sai da listagem, mas você pode renovar a qualquer
                momento no painel do usuário.
              </p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
