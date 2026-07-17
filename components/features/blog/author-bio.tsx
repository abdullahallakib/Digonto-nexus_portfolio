import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import type { PersonSummary } from "@/types/content";

export function AuthorBio({ author }: { author: PersonSummary }) {
  return (
    <div className="flex items-start gap-4 rounded-xl border border-border bg-card p-6">
      <Avatar className="h-12 w-12">
        <AvatarImage src={author.avatar} alt={author.name} />
        <AvatarFallback>{author.name[0]}</AvatarFallback>
      </Avatar>
      <div>
        <p className="font-semibold">{author.name}</p>
        {author.title && <p className="text-sm text-muted-foreground">{author.title}</p>}
        {author.bio && <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{author.bio}</p>}
      </div>
    </div>
  );
}
