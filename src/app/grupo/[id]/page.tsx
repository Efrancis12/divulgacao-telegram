"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import Header from "@/components/custom/header";
import Footer from "@/components/custom/footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useGroups } from "@/hooks/useGroups";
import { Group } from "@/lib/types";
import {
  Users,
  Calendar,
  ExternalLink,
  Crown,
  Star,
  Clock,
  CreditCard,
  AlertCircle,
} from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

export default function GrupoPage() {
  const params = useParams();
  const router = useRouter();
  const { getGroupById } = useGroups();
  const [group, setGroup] = useState<Group | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (params.id) {
      const foundGroup = getGroupById(params.id as string);
      setGroup(foundGroup || null);
      setLoading(false);
    }
  }, [params.id, getGroupById]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
        <Header />
        <div className="container mx-auto px-4 py-20 text-center">
          <p className="text-gray-600">Carregando...</p>
        </div>
        <Footer />
      </div>
    );
  }

  if (!group) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
        <Header />
        <div className="container mx-auto px-4 py-20 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-100 mb-4">
            <AlertCircle className="w-8 h-8 text-red-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Grupo não encontrado
          </h1>
          <p className="text-gray-600 mb-8">
            O grupo que você está procurando não existe ou foi removido.
          </p>
          <Link href="/grupos">
            <Button>Ver Todos os Grupos</Button>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const diasRestantes = Math.ceil(
    (group.dataExpiracao.getTime() - new Date().getTime()) /
      (1000 * 60 * 60 * 24)
  );

  const isExpiringSoon = diasRestantes <= 3 && diasRestantes > 0;
  const isExpired = group.status === "expirado" || diasRestantes <= 0;

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Header />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Plano Badge */}
          {group.plano !== "basico" && (
            <div className="mb-6">
              <div
                className={`inline-flex items-center px-4 py-2 rounded-full text-white font-semibold ${
                  group.plano === "premium"
                    ? "bg-gradient-to-r from-yellow-500 to-orange-500"
                    : "bg-gradient-to-r from-blue-500 to-purple-600"
                }`}
              >
                {group.plano === "premium" ? (
                  <Crown className="w-5 h-5 mr-2" />
                ) : (
                  <Star className="w-5 h-5 mr-2" />
                )}
                {group.plano === "premium" ? "GRUPO PREMIUM" : "GRUPO DESTAQUE"}
              </div>
            </div>
          )}

          {/* Card Principal */}
          <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-br from-blue-600 to-purple-600 text-white p-8">
              <h1 className="text-4xl font-bold mb-4">{group.nome}</h1>
              <div className="flex flex-wrap gap-2">
                <Badge className="bg-white/20 text-white border-white/30">
                  {group.categoria}
                </Badge>
                <Badge
                  className={
                    isExpired
                      ? "bg-red-500 text-white"
                      : isExpiringSoon
                      ? "bg-yellow-500 text-white"
                      : "bg-green-500 text-white"
                  }
                >
                  {isExpired
                    ? "Expirado"
                    : isExpiringSoon
                    ? "Expirando em breve"
                    : "Ativo"}
                </Badge>
              </div>
            </div>

            {/* Conteúdo */}
            <div className="p-8">
              {/* Alerta de Expiração */}
              {isExpiringSoon && !isExpired && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
                  <div className="flex items-start">
                    <Clock className="w-5 h-5 text-yellow-600 mr-3 mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold text-yellow-900">
                        Anúncio expirando em breve!
                      </p>
                      <p className="text-sm text-yellow-700 mt-1">
                        Este anúncio expira em {diasRestantes}{" "}
                        {diasRestantes === 1 ? "dia" : "dias"}. Renove agora
                        para continuar aparecendo na plataforma.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {isExpired && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                  <div className="flex items-start">
                    <AlertCircle className="w-5 h-5 text-red-600 mr-3 mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold text-red-900">
                        Anúncio Expirado
                      </p>
                      <p className="text-sm text-red-700 mt-1">
                        Este anúncio expirou e não aparece mais nas listagens.
                        Renove para reativar.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Descrição */}
              <div className="mb-8">
                <h2 className="text-xl font-bold text-gray-900 mb-3">
                  Sobre o Grupo
                </h2>
                <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                  {group.descricao}
                </p>
              </div>

              {/* Informações */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="flex items-start">
                  <Calendar className="w-5 h-5 text-gray-400 mr-3 mt-1" />
                  <div>
                    <p className="text-sm font-semibold text-gray-900">
                      Data de Criação
                    </p>
                    <p className="text-sm text-gray-600">
                      {format(group.dataCriacao, "dd 'de' MMMM 'de' yyyy", {
                        locale: ptBR,
                      })}
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Clock className="w-5 h-5 text-gray-400 mr-3 mt-1" />
                  <div>
                    <p className="text-sm font-semibold text-gray-900">
                      Data de Expiração
                    </p>
                    <p className="text-sm text-gray-600">
                      {format(group.dataExpiracao, "dd 'de' MMMM 'de' yyyy", {
                        locale: ptBR,
                      })}
                    </p>
                  </div>
                </div>
              </div>

              {/* Botões de Ação */}
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href={group.linkTelegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1"
                >
                  <Button
                    size="lg"
                    className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-lg"
                  >
                    <Users className="w-5 h-5 mr-2" />
                    Entrar no Telegram
                  </Button>
                </a>

                {(isExpired || isExpiringSoon) && (
                  <Link href="/planos" className="flex-1">
                    <Button
                      size="lg"
                      variant="outline"
                      className="w-full text-lg border-2"
                    >
                      <CreditCard className="w-5 h-5 mr-2" />
                      Renovar Anúncio
                    </Button>
                  </Link>
                )}
              </div>
            </div>
          </div>

          {/* Info Box */}
          <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h3 className="font-semibold text-gray-900 mb-2">
              💡 Dica para o dono do grupo
            </h3>
            <p className="text-sm text-gray-700">
              Acesse o{" "}
              <Link href="/painel" className="text-blue-600 hover:underline">
                Painel do Usuário
              </Link>{" "}
              para editar, renovar ou gerenciar este anúncio.
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
