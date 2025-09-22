import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export const useVaccines = () => {
  return useQuery({
    queryKey: ["vaccines"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("vaccines")
        .select("*")
        .order("name");
      
      if (error) throw error;
      return data;
    },
  });
};