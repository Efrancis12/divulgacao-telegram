"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/custom/header";
import Footer from "@/components/custom/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useGroups } from "@/hooks/useGroups";
import { CATEGORIES, FREE_TRIAL_DAYS } from "@/lib/constants";
import { Group, Category } from "@/lib/types";
import { Send, CheckCircle } from "lucide-react";
import { toast } from "sonner";

export default function EnviarGrupo() {
  const router = useRouter();
  const { addGroup } = useGroups();
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    nome: "",
    categoria: "" as Category | "",
    descricao: "",
    linkTelegram: "",
    emailDono: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Validações
      if (!formData.nome || !formData.categoria || !formData.descricao || !formData.linkTelegram || !formData.emailDono) {
        toast.error("Por favor, preencha todos os campos");
        setLoading(false);
        return;
      }

      // Criar novo grupo
      const dataCriacao = new Date();
      const dataExpiracao = new Date();
      dataExpiracao.setDate(dataExpiracao.getDate() + FREE_TRIAL_DAYS);

      const novoGrupo: Group = {
        id: `group_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        nome: formData.nome,
        categoria: formData.categoria as Category,
        descricao: formData.descricao,
        linkTelegram: formData.linkTelegram,
        emailDono: formData.emailDono,
        dataCriacao,
        dataExpiracao,
        status: "ativo",
        plano: "basico",
      };

      addGroup(novoGrupo);

      // Simular envio de email (em produção, usar API real)
      console.log("Email enviado para:", formData.emailDono);
      console.log("Grupo criado:", novoGrupo);

      setSubmitted(true);
      toast.success("Grupo cadastrado com sucesso!");

      // Redirecionar após 3 segundos
      setTimeout(() => {
        router.push(`/grupo/${novoGrupo.id}`);
      }, 3000);
    } catch (error) {
      console.error("Erro ao cadastrar grupo:", error);
      toast.error("Erro ao cadastrar grupo. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
        <Header />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-2xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 mb-6">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Grupo Cadastrado com Sucesso!
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Seu grupo está ativo e já aparece na listagem. Você tem{" "}
              <span className="font-bold text-blue-600">{FREE_TRIAL_DAYS} dias grátis</span> para
              testar nossa plataforma!
            </p>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
              <p className="text-sm text-gray-700">
                Enviamos um email de confirmação para{" "}
                <span className="font-semibold">{formData.emailDono}</span> com
                todas as informações do seu anúncio.
              </p>
            </div>
            <p className="text-gray-500 text-sm">
              Redirecionando para a página do seu grupo...
            </p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Header />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Cadastrar Grupo ou Canal
            </h1>
            <p className="text-xl text-gray-600">
              Preencha os dados abaixo e comece a divulgar gratuitamente por{" "}
              {FREE_TRIAL_DAYS} dias!
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Nome do Grupo */}
              <div>
                <Label htmlFor="nome">Nome do Grupo/Canal *</Label>
                <Input
                  id="nome"
                  type="text"
                  placeholder="Ex: Grupo de Tecnologia"
                  value={formData.nome}
                  onChange={(e) =>
                    setFormData({ ...formData, nome: e.target.value })
                  }
                  required
                  className="mt-2"
                />
              </div>

              {/* Categoria */}
              <div>
                <Label htmlFor="categoria">Categoria *</Label>
                <Select
                  value={formData.categoria}
                  onValueChange={(value) =>
                    setFormData({ ...formData, categoria: value as Category })
                  }
                  required
                >
                  <SelectTrigger className="mt-2">
                    <SelectValue placeholder="Selecione uma categoria" />
                  </SelectTrigger>
                  <SelectContent>
                    {CATEGORIES.map((cat) => (
                      <SelectItem key={cat} value={cat}>
                        {cat}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Descrição */}
              <div>
                <Label htmlFor="descricao">Descrição *</Label>
                <Textarea
                  id="descricao"
                  placeholder="Descreva seu grupo ou canal..."
                  value={formData.descricao}
                  onChange={(e) =>
                    setFormData({ ...formData, descricao: e.target.value })
                  }
                  required
                  className="mt-2 min-h-[120px]"
                />
              </div>

              {/* Link do Telegram */}
              <div>
                <Label htmlFor="linkTelegram">Link do Telegram *</Label>
                <Input
                  id="linkTelegram"
                  type="url"
                  placeholder="https://t.me/seugrupo"
                  value={formData.linkTelegram}
                  onChange={(e) =>
                    setFormData({ ...formData, linkTelegram: e.target.value })
                  }
                  required
                  className="mt-2"
                />
              </div>

              {/* Email do Dono */}
              <div>
                <Label htmlFor="emailDono">Seu E-mail *</Label>
                <Input
                  id="emailDono"
                  type="email"
                  placeholder="seu@email.com"
                  value={formData.emailDono}
                  onChange={(e) =>
                    setFormData({ ...formData, emailDono: e.target.value })
                  }
                  required
                  className="mt-2"
                />
                <p className="text-sm text-gray-500 mt-1">
                  Usaremos este email para notificações importantes
                </p>
              </div>

              {/* Info Box */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-gray-700">
                  <strong>🎉 Período de teste grátis:</strong> Seu anúncio
                  ficará ativo por {FREE_TRIAL_DAYS} dias gratuitamente. Após
                  esse período, você receberá um email para renovar com um de
                  nossos planos.
                </p>
              </div>

              {/* Botão Submit */}
              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-lg py-6"
              >
                {loading ? (
                  "Cadastrando..."
                ) : (
                  <>
                    <Send className="w-5 h-5 mr-2" />
                    Cadastrar Grupo Grátis
                  </>
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
