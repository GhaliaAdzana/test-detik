"use client";

import { createContext, useContext, useState } from "react";
import type { NewsCategory } from "@/data/editorial";

type CategoryContextValue = {
  category: NewsCategory;
  setCategory: (category: NewsCategory) => void;
};

const CategoryContext = createContext<CategoryContextValue | null>(null);

export function CategoryProvider({ children }: { children: React.ReactNode }) {
  const [category, setCategory] = useState<NewsCategory>("Semua");

  return <CategoryContext.Provider value={{ category, setCategory }}>{children}</CategoryContext.Provider>;
}

export function useCategory() {
  const value = useContext(CategoryContext);
  if (!value) throw new Error("useCategory must be used within CategoryProvider");
  return value;
}
