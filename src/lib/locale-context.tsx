"use client";

import { createContext, useContext } from "react";
import type { Locale } from "./locale";

const LocaleContext = createContext<Locale>("es");

export const LocaleProvider = LocaleContext.Provider;
export const useLocale = () => useContext(LocaleContext);
