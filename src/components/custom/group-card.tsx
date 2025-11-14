"use client";

import Link from "next/link";
import { Group } from "@/lib/types";
import { Users, Calendar, ExternalLink, Crown, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface GroupCardProps {
  group: Group;
}

export default function GroupCard({ group }: GroupCardProps) {
  const diasRestantes = Math.ceil(
    (group.dataExpiracao.getTime() - new Date().getTime()) /
      (1000 * 60 * 60 * 24)
  );

  return (
    <div className="bg-white rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300 overflow-hidden group">
      {/* Header com Plano */}
      {group.plano !== "basico" && (
        <div
          className={`px-4 py-2 text-white text-sm font-semibold flex items-center justify-between ${
            group.plano === "premium"
              ? "bg-gradient-to-r from-yellow-500 to-orange-500"
              : "bg-gradient-to-r from-blue-500 to-purple-600"
          }`}
        >
          <span className="flex items-center">
            {group.plano === "premium" ? (
              <Crown className="w-4 h-4 mr-2" />
            ) : (
              <Star className="w-4 h-4 mr-2" />
            )}
            {group.plano === "premium" ? "PREMIUM" : "DESTAQUE"}
          </span>
        </div>
      )}

      <div className="p-6">
        {/* Título e Categoria */}
        <div className="mb-4">
          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
            {group.nome}
          </h3>
          <Badge variant="secondary" className="text-xs">
            {group.categoria}
          </Badge>
        </div>

        {/* Descrição */}
        <p className="text-gray-600 text-sm mb-4 line-clamp-3">
          {group.descricao}
        </p>

        {/* Info */}
        <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
          <span className="flex items-center">
            <Calendar className="w-3 h-3 mr-1" />
            {diasRestantes > 0 ? `${diasRestantes} dias restantes` : "Expira hoje"}
          </span>
        </div>

        {/* Botões */}
        <div className="flex gap-2">
          <Link href={`/grupo/${group.id}`} className="flex-1">
            <Button variant="outline" className="w-full">
              Ver Detalhes
            </Button>
          </Link>
          <a
            href={group.linkTelegram}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1"
          >
            <Button className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700">
              <Users className="w-4 h-4 mr-2" />
              Entrar
            </Button>
          </a>
        </div>
      </div>
    </div>
  );
}
