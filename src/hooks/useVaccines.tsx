import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export const useVaccines = () => {
  return useQuery({
    queryKey: ["vaccines"],
    queryFn: async () => {
      try {
        const { data, error } = await supabase
          .from("vaccines" as any)
          .select("*")
          .order("name");
        
        if (error) throw error;
        return data;
      } catch (error) {
        console.warn("Vaccines table not available yet:", error);
        return [];
      }
    },
  });
};