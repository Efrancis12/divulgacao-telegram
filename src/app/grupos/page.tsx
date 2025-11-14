"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Header from "@/components/custom/header";
import Footer from "@/components/custom/footer";
import GroupCard from "@/components/custom/group-card";
import AgeVerificationModal from "@/components/custom/age-verification-modal";
import { Button } from "@/components/ui/button";
import { useGroups } from "@/hooks/useGroups";
import { CATEGORIES, ADULT_CATEGORIES } from "@/lib/constants";
import { Category } from "@/lib/types";
import { Filter, Grid3x3 } from "lucide-react";

function GruposContent() {
  const searchParams = useSearchParams();
  const categoriaParam = searchParams.get("categoria");
  
  const { getActiveGroups, getGroupsByCategory } = useGroups();
  const [selectedCategory, setSelectedCategory] = useState<Category | "Todas">(
    (categoriaParam as Category) || "Todas"
  );
  const [showAgeModal, setShowAgeModal] = useState(false);
  const [pendingCategory, setPendingCategory] = useState<Category | null>(null);

  const allGroups = getActiveGroups();
  const filteredGroups =
    selectedCategory === "Todas"
      ? allGroups
      : getGroupsByCategory(selectedCategory);

  // Verificar se categoria inicial é adulta
  useEffect(() => {
    if (categoriaParam && ADULT_CATEGORIES.includes(categoriaParam as Category)) {
      setPendingCategory(categoriaParam as Category);
      setShowAgeModal(true);
    }
  }, [categoriaParam]);

  const handleCategoryChange = (category: Category | "Todas") => {
    if (category !== "Todas" && ADULT_CATEGORIES.includes(category as Category)) {
      setPendingCategory(category as Category);
      setShowAgeModal(true);
    } else {
      setSelectedCategory(category);
    }
  };

  const handleAgeConfirm = () => {
    if (pendingCategory) {
      setSelectedCategory(pendingCategory);
      setPendingCategory(null);
    }
    setShowAgeModal(false);
  };

  const handleAgeCancel = () => {
    setShowAgeModal(false);
    setPendingCategory(null);
    setSelectedCategory("Todas");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Header />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Todos os Grupos e Canais
          </h1>
          <p className="text-xl text-gray-600">
            Explore {allGroups.length} grupos ativos em diversas categorias
          </p>
        </div>

        {/* Filtro de Categorias */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6 mb-8">
          <div className="flex items-center mb-4">
            <Filter className="w-5 h-5 mr-2 text-gray-600" />
            <h2 className="text-lg font-semibold text-gray-900">
              Filtrar por Categoria
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              variant={selectedCategory === "Todas" ? "default" : "outline"}
              onClick={() => setSelectedCategory("Todas")}
              className={
                selectedCategory === "Todas"
                  ? "bg-gradient-to-r from-blue-500 to-purple-600"
                  : ""
              }
            >
              Todas
            </Button>
            {CATEGORIES.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => handleCategoryChange(category)}
                className={
                  selectedCategory === category
                    ? "bg-gradient-to-r from-blue-500 to-purple-600"
                    : ""
                }
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Resultados */}
        <div className="mb-6">
          <div className="flex items-center justify-between">
            <p className="text-gray-600">
              <span className="font-semibold">{filteredGroups.length}</span>{" "}
              {filteredGroups.length === 1 ? "grupo encontrado" : "grupos encontrados"}
              {selectedCategory !== "Todas" && (
                <span> em <strong>{selectedCategory}</strong></span>
              )}
            </p>
            <div className="flex items-center text-gray-600">
              <Grid3x3 className="w-4 h-4 mr-2" />
              <span className="text-sm">Grade</span>
            </div>
          </div>
        </div>

        {/* Grid de Grupos */}
        {filteredGroups.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGroups.map((group) => (
              <GroupCard key={group.id} group={group} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
              <Grid3x3 className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Nenhum grupo encontrado
            </h3>
            <p className="text-gray-600">
              Não há grupos ativos nesta categoria no momento.
            </p>
          </div>
        )}
      </div>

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

export default function GruposPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
        <Header />
        <div className="container mx-auto px-4 py-20 text-center">
          <p className="text-gray-600">Carregando grupos...</p>
        </div>
        <Footer />
      </div>
    }>
      <GruposContent />
    </Suspense>
  );
}
