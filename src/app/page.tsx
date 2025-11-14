"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Header from "@/components/custom/header";
import Footer from "@/components/custom/footer";
import GroupCard from "@/components/custom/group-card";
import AgeVerificationModal from "@/components/custom/age-verification-modal";
import { Button } from "@/components/ui/button";
import { useGroups } from "@/hooks/useGroups";
import { CATEGORIES, ADULT_CATEGORIES } from "@/lib/constants";
import { Category } from "@/lib/types";
import {
  Sparkles,
  TrendingUp,
  Clock,
  Users,
  Send,
  Shield,
  Zap,
} from "lucide-react";

export default function Home() {
  const router = useRouter();
  const { getPremiumGroups, getDestaqueGroups, getRecentGroups } = useGroups();
  const [showAgeModal, setShowAgeModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(
    null
  );

  const premiumGroups = getPremiumGroups();
  const destaqueGroups = getDestaqueGroups();
  const recentGroups = getRecentGroups(6);

  const handleCategoryClick = (category: Category) => {
    if (ADULT_CATEGORIES.includes(category)) {
      setSelectedCategory(category);
      setShowAgeModal(true);
    } else {
      router.push(`/grupos?categoria=${encodeURIComponent(category)}`);
    }
  };

  const handleAgeConfirm = () => {
    if (selectedCategory) {
      setShowAgeModal(false);
      router.push(`/grupos?categoria=${encodeURIComponent(selectedCategory)}`);
    }
  };

  const handleAgeCancel = () => {
    setShowAgeModal(false);
    setSelectedCategory(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Header />

      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 text-white">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full mb-6">
              <Sparkles className="w-4 h-4 mr-2" />
              <span className="text-sm font-semibold">
                7 dias grátis para testar!
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Divulgue seu grupo ou canal do Telegram no MegaLinksPro!
            </h1>
            <p className="text-xl sm:text-2xl mb-8 text-white/90">
              Ganhe mais membros com facilidade — 7 dias grátis para testar!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/enviar">
                <Button
                  size="lg"
                  className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-6"
                >
                  <Send className="w-5 h-5 mr-2" />
                  Cadastrar Meu Grupo
                </Button>
              </Link>
              <Link href="/grupos">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-white text-white bg-white/20 hover:bg-white/30 backdrop-blur-sm text-lg px-8 py-6"
                >
                  <Users className="w-5 h-5 mr-2" />
                  Ver Todos os Grupos
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Benefícios */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 mb-4">
                <Zap className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">Rápido e Fácil</h3>
              <p className="text-gray-600">
                Cadastre seu grupo em menos de 2 minutos
              </p>
            </div>
            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-purple-100 mb-4">
                <TrendingUp className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">Mais Membros</h3>
              <p className="text-gray-600">
                Alcance milhares de pessoas interessadas
              </p>
            </div>
            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-pink-100 mb-4">
                <Shield className="w-8 h-8 text-pink-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">Seguro e Confiável</h3>
              <p className="text-gray-600">
                Plataforma verificada e protegida
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Grupos Premium */}
      {premiumGroups.length > 0 && (
        <section className="py-16 bg-gradient-to-br from-yellow-50 to-orange-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 flex items-center">
                  <Sparkles className="w-8 h-8 mr-3 text-yellow-500" />
                  Grupos Premium
                </h2>
                <p className="text-gray-600 mt-2">
                  Os melhores grupos em destaque
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {premiumGroups.map((group) => (
                <GroupCard key={group.id} group={group} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Categorias */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Explore por Categoria
            </h2>
            <p className="text-gray-600 text-lg">
              Encontre grupos do seu interesse
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => handleCategoryClick(category)}
                className="p-4 bg-white rounded-xl border-2 border-gray-200 hover:border-blue-500 hover:shadow-lg transition-all duration-300 text-center group"
              >
                <div className="text-sm font-semibold text-gray-700 group-hover:text-blue-600 transition-colors">
                  {category}
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grupos Recentes */}
      {recentGroups.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 flex items-center">
                  <Clock className="w-8 h-8 mr-3 text-blue-500" />
                  Grupos Mais Recentes
                </h2>
                <p className="text-gray-600 mt-2">
                  Novos grupos adicionados recentemente
                </p>
              </div>
              <Link href="/grupos">
                <Button variant="outline">Ver Todos</Button>
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recentGroups.map((group) => (
                <GroupCard key={group.id} group={group} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Final */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Pronto para crescer sua comunidade?
          </h2>
          <p className="text-xl mb-8 text-white/90">
            Cadastre seu grupo agora e aproveite 7 dias grátis!
          </p>
          <Link href="/enviar">
            <Button
              size="lg"
              className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-6"
            >
              <Send className="w-5 h-5 mr-2" />
              Começar Agora
            </Button>
          </Link>
        </div>
      </section>

      <Footer />

      {/* Modal de Verificação de Idade */}
      <AgeVerificationModal
        isOpen={showAgeModal}
        onConfirm={handleAgeConfirm}
        onCancel={handleAgeCancel}
      />
    </div>
  );
}
