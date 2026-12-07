export type Category = "College Years" | "OJT" | "Reflection";
export type Filter = "All Posts" | Category;

export type Photo = { src: string; alt: string; caption?: string };

export type Entry = {
  slug: string;
  category: Category;
  label: string;
  title: string;
  summary: string;
  sections: {
    heading: string;
    prompt: string;
    text: string;
    photos?: (Photo & { width: number; height: number })[];
  }[];
};
