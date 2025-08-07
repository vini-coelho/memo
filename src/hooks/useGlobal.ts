import { useContext } from "react";
import { GlobalContext } from "@/contexts/global";

export function useGlobal() {
  return useContext(GlobalContext);
}
