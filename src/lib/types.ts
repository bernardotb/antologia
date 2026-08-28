export type NoteDTO = {
  id: string;
  title: string;
  content: string;
  tags: string[];
  itemId: number | null;
  itemNumber: number | null;
  itemTitle: string | null;
  thinkerName: string | null;
  createdAt: string;
  updatedAt: string;
};

export type BookmarkDTO = {
  id: string;
  type: "favorito" | "refletir";
  item: {
    number: number;
    title: string;
    thesis: string;
    thinker: { name: string; dates: string; period: string };
  };
};
