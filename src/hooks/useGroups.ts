"use client";

import { useState, useEffect } from "react";
import { Group } from "@/lib/types";

// Simulação de banco de dados local (localStorage)
export function useGroups() {
  const [groups, setGroups] = useState<Group[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadGroups();
  }, []);

  const loadGroups = () => {
    try {
      const stored = localStorage.getItem("megalinks_groups");
      if (stored) {
        const parsed = JSON.parse(stored);
        // Converter strings de data para Date objects
        const groupsWithDates = parsed.map((g: any) => ({
          ...g,
          dataCriacao: new Date(g.dataCriacao),
          dataExpiracao: new Date(g.dataExpiracao),
        }));
        setGroups(groupsWithDates);
      }
    } catch (error) {
      console.error("Erro ao carregar grupos:", error);
    } finally {
      setLoading(false);
    }
  };

  const addGroup = (group: Group) => {
    const newGroups = [...groups, group];
    setGroups(newGroups);
    localStorage.setItem("megalinks_groups", JSON.stringify(newGroups));
  };

  const updateGroup = (id: string, updates: Partial<Group>) => {
    const newGroups = groups.map((g) =>
      g.id === id ? { ...g, ...updates } : g
    );
    setGroups(newGroups);
    localStorage.setItem("megalinks_groups", JSON.stringify(newGroups));
  };

  const deleteGroup = (id: string) => {
    const newGroups = groups.filter((g) => g.id !== id);
    setGroups(newGroups);
    localStorage.setItem("megalinks_groups", JSON.stringify(newGroups));
  };

  const getGroupById = (id: string) => {
    return groups.find((g) => g.id === id);
  };

  const getActiveGroups = () => {
    return groups.filter((g) => g.status === "ativo");
  };

  const getGroupsByCategory = (category: string) => {
    return groups.filter(
      (g) => g.categoria === category && g.status === "ativo"
    );
  };

  const getPremiumGroups = () => {
    return groups.filter((g) => g.plano === "premium" && g.status === "ativo");
  };

  const getDestaqueGroups = () => {
    return groups.filter((g) => g.plano === "destaque" && g.status === "ativo");
  };

  const getRecentGroups = (limit: number = 6) => {
    return groups
      .filter((g) => g.status === "ativo")
      .sort(
        (a, b) => b.dataCriacao.getTime() - a.dataCriacao.getTime()
      )
      .slice(0, limit);
  };

  return {
    groups,
    loading,
    addGroup,
    updateGroup,
    deleteGroup,
    getGroupById,
    getActiveGroups,
    getGroupsByCategory,
    getPremiumGroups,
    getDestaqueGroups,
    getRecentGroups,
  };
}
