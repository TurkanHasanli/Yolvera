import { queryOptions, useQuery } from "@tanstack/react-query";

import { supabase } from "@/integrations/supabase/client";

// Read-only view of the signed-in user for session-driven UI. The single auth
// listener in __root.tsx refreshes it; do not add other subscribers.
export const sessionUserOptions = queryOptions({
  queryKey: ["session-user"],
  queryFn: async () => {
    const { data } = await supabase.auth.getSession();
    const user = data.session?.user;
    return user ? { id: user.id, email: user.email ?? "" } : null;
  },
  staleTime: Infinity,
});

export function useSessionUser() {
  return useQuery(sessionUserOptions).data ?? null;
}
