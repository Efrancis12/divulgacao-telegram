"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/custom/header";
import Footer from "@/components/custom/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { useGroups } from "@/hooks/useGroups";
import { Group } from "@/lib/types";
import {
  Edit,
  Trash2,
  CreditCard,
  Search,
  AlertCircle,
  CheckCircle,
  Clock,
} from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import Link from "next/link";
import { toast } from "sonner";

export default function PainelPage() {
  const router = useRouter();
  const { groups, deleteGroup } = useGroups();
  const [searchEmail, setSearchEmail] = useState("");
  const [userGroups, setUserGroups] = useState<Group[]>([]);
  const [searched, setSearched] = useState(false);

  const handleSearch = () => {
    if (!searchEmail.trim()) {
      toast.error("Digite um email para buscar");
      return;
    }

    const filtered = groups.filter(
      (g) => g.emailDono.toLowerCase() === searchEmail.toLowerCase()
    );
    setUserGroups(filtered);
    setSearched(true);
  };

  const handleDelete = (id: string, nome: string) => {
    if (
      confirm(
        `Tem certeza que deseja excluir o grupo "${nome}"? Esta ação não pode ser desfeita.`
      )
    ) {
      deleteGroup(id);
      setUserGroups(userGroups.filter((g) => g.id !== id));
      toast.success("Grupo excluído com sucesso!");
    }
  };

  const getStatusBadge = (group: Group) => {
    const diasRestantes = Math.ceil(
      (group.dataExpiracao.getTime() - new Date().getTime()) /
        (1000 * 60 * 60 * 24)
    );

    if (group.status === "expirado" || diasRestantes <= 0) {
      return (
        <Badge className="bg-red-500 text-white">
          <AlertCircle className="w-3 h-3 mr-1" />
          Expirado
        </Badge>
      );
    } else if (diasRestantes <= 3) {
      return (
        <Badge className="bg-yellow-500 text-white">
          <Clock className="w-3 h-3 mr-1" />
          Expira em {diasRestantes}d
        </Badge>
      );
    } else {
      return (
        <Badge className="bg-green-500 text-white">
          <CheckCircle className="w-3 h-3 mr-1" />
          Ativo
        </Badge>
      );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Header />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Painel do Usuário
            </h1>
            <p className="text-xl text-gray-600">
              Gerencie seus grupos e canais cadastrados
            </p>
          </div>

          {/* Busca por Email */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Buscar Meus Grupos
            </h2>
            <p className="text-gray-600 mb-6">
              Digite o email que você usou para cadastrar seus grupos
            </p>

            <div className="flex gap-4">
              <div className="flex-1">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="seu@email.com"
                  value={searchEmail}
                  onChange={(e) => setSearchEmail(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSearch()}
                  className="mt-2"
                />
              </div>
              <div className="flex items-end">
                <Button
                  onClick={handleSearch}
                  className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                >
                  <Search className="w-4 h-4 mr-2" />
                  Buscar
                </Button>
              </div>
            </div>
          </div>

          {/* Resultados */}
          {searched && (
            <div>
              {userGroups.length === 0 ? (
                <div className="text-center py-12 bg-white rounded-2xl shadow-lg border border-gray-200">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
                    <AlertCircle className="w-8 h-8 text-gray-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Nenhum grupo encontrado
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Não encontramos grupos cadastrados com este email.
                  </p>
                  <Link href="/enviar">
                    <Button>Cadastrar Novo Grupo</Button>
                  </Link>
                </div>
              ) : (
                <div>
                  <div className="mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">
                      Seus Grupos ({userGroups.length})
                    </h2>
                  </div>

                  <div className="space-y-4">
                    {userGroups.map((group) => {
                      const diasRestantes = Math.ceil(
                        (group.dataExpiracao.getTime() - new Date().getTime()) /
                          (1000 * 60 * 60 * 24)
                      );

                      return (
                        <div
                          key={group.id}
                          className="bg-white rounded-xl shadow-lg border border-gray-200 p-6 hover:border-blue-300 transition-all"
                        >
                          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                            {/* Info */}
                            <div className="flex-1">
                              <div className="flex items-start gap-3 mb-3">
                                <div className="flex-1">
                                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                                    {group.nome}
                                  </h3>
                                  <div className="flex flex-wrap gap-2 mb-2">
                                    <Badge variant="secondary">
                                      {group.categoria}
                                    </Badge>
                                    {getStatusBadge(group)}
                                    <Badge
                                      className={
                                        group.plano === "premium"
                                          ? "bg-gradient-to-r from-yellow-500 to-orange-500 text-white"
                                          : group.plano === "destaque"
                                          ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white"
                                          : "bg-gray-200 text-gray-700"
                                      }
                                    >
                                      {group.plano === "premium"
                                        ? "Premium"
                                        : group.plano === "destaque"
                                        ? "Destaque"
                                        : "Básico"}
                                    </Badge>
                                  </div>
                                  <p className="text-sm text-gray-600">
                                    Expira em:{" "}
                                    {format(
                                      group.dataExpiracao,
                                      "dd/MM/yyyy",
                                      { locale: ptBR }
                                    )}{" "}
                                    ({diasRestantes > 0 ? diasRestantes : 0}{" "}
                                    dias restantes)
                                  </p>
                                </div>
                              </div>
                            </div>

                            {/* Ações */}
                            <div className="flex flex-wrap gap-2">
                              <Link href={`/grupo/${group.id}`}>
                                <Button variant="outline" size="sm">
                                  Ver Página
                                </Button>
                              </Link>
                              <Link href="/planos">
                                <Button
                                  size="sm"
                                  className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                                >
                                  <CreditCard className="w-4 h-4 mr-2" />
                                  Renovar
                                </Button>
                              </Link>
                              <Button
                                variant="destructive"
                                size="sm"
                                onClick={() => handleDelete(group.id, group.nome)}
                              >
                                <Trash2 className="w-4 h-4 mr-2" />
                                Excluir
                              </Button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Info Box */}
          {!searched && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 text-center">
              <h3 className="font-semibold text-gray-900 mb-2">
                💡 Como funciona?
              </h3>
              <p className="text-sm text-gray-700">
                Digite o email que você usou ao cadastrar seus grupos para
                visualizar e gerenciar todos os seus anúncios em um só lugar.
              </p>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
