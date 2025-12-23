import { api } from "@/lib/http/api";

export type AppUser = {
    id: string;
    email?: string;
    role?: "admin" | "moderator";
};

type ListUsersResponse = {
    success: boolean;
    data: any[];
};

export async function fetchUsers(): Promise<AppUser[]> {
    const res = await api.get<ListUsersResponse>("/admin/users");

    return res.data.data.map((u) => ({
        id: u.id,
        email: u.emailAddresses?.[0]?.emailAddress,
        role: u.publicMetadata?.role,
    }));
}
