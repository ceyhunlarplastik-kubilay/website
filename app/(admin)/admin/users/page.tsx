"use client";

import { useUsers } from "@/hooks/users/useUser";

export default function UsersPage() {
  const { data, isLoading, error } = useUsers();

  if (isLoading) {
    return <div className="text-muted-foreground">Loading users...</div>;
  }

  if (error) {
    // normalde error.tsx yakalar, ama fallback olarak kalabilir
    return <div className="text-red-600">Hata: {(error as Error).message}</div>;
  }

  if (!data || data.length === 0) {
    return <div className="text-muted-foreground">No users found</div>;
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Users</h1>

      <ul className="space-y-2">
        {data.map((u) => (
          <li key={u.id} className="rounded border p-3">
            <div className="font-medium">{u.email ?? u.id}</div>
            <div className="text-sm text-muted-foreground">{u.role ?? "-"}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
