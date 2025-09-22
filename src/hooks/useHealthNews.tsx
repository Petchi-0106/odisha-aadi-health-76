import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export const useHealthNews = () => {
  return useQuery({
    queryKey: ["health-news"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("health_news")
        .select("*")
        .eq("is_active", true)
        .order("created_at", { ascending: false })
        .limit(10);
      
      if (error) throw error;
      return data;
    },
  });
};

export const useOutbreaks = () => {
  return useQuery({
    queryKey: ["outbreaks"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("outbreaks")
        .select("*")
        .eq("is_active", true)
        .order("reported_date", { ascending: false })
        .limit(5);
      
      if (error) throw error;
      return data;
    },
  });
};