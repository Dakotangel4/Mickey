import { useEffect } from "react";

interface HeadProps {
  title: string;
  description: string;
}

export function Head({ title, description }: HeadProps) {
  useEffect(() => {
    document.title = `${title} | Mikco Corporate Services Ltd`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", description);
    } else {
      const meta = document.createElement("meta");
      meta.name = "description";
      meta.content = description;
      document.head.appendChild(meta);
    }
  }, [title, description]);

  return null;
}
