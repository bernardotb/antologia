import type { Metadata } from "next";
import { BookmarksManager } from "@/components/BookmarksManager";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Favoritos" };

export default function FavoritosPage() {
  return <BookmarksManager />;
}
