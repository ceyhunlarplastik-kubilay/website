"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function UsersError({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Users page error:", error);
  }, [error]);

  return (
    <div className="space-y-4 rounded border border-red-200 bg-red-50 p-6">
      <h2 className="text-lg font-semibold text-red-700">
        Kullanıcılar yüklenirken bir hata oluştu
      </h2>

      <p className="text-sm text-red-600">{error.message}</p>

      <div className="flex gap-2">
        <Button variant="destructive" onClick={() => reset()}>
          Tekrar dene
        </Button>

        <Button
          variant="outline"
          onClick={() => {
            window.location.href = "/admin";
          }}
        >
          Admin Dashboard’a dön
        </Button>
      </div>
    </div>
  );
}
