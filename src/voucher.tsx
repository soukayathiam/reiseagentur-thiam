// Gutschein-Pop-up: Öffnen/Schließen von überall (Header, Link mit #gutschein)
import { createContext, ReactNode, useContext, useEffect, useState } from "react";

type Ctx = { open: boolean; setOpen: (v: boolean) => void };
const VoucherContext = createContext<Ctx>({ open: false, setOpen: () => {} });

export function VoucherProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const check = () => {
      if (window.location.hash === "#gutschein") setOpen(true);
    };
    check();
    window.addEventListener("hashchange", check);
    return () => window.removeEventListener("hashchange", check);
  }, []);
  return <VoucherContext.Provider value={{ open, setOpen }}>{children}</VoucherContext.Provider>;
}

export const useVoucher = () => useContext(VoucherContext);
