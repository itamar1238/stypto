import { Card, Text } from "@/components/ui";

interface NewsItem {
  title: string;
  source: string;
  publishedAt: Date;
  url: string;
}

interface NewsSectionProps {
  news: NewsItem[];
}

export function NewsSection({ news }: NewsSectionProps) {
  if (news.length === 0) {
    return (
      <section>
        <div className="mb-4">
          <Text variant="label" color="muted">
            Recent News
          </Text>
        </div>
        <Card>
          <Text variant="body" color="muted">
            No recent news available
          </Text>
        </Card>
      </section>
    );
  }

  return (
    <section>
      <div className="mb-4">
        <Text variant="label" color="muted">
          Recent News
        </Text>
      </div>
      <Card padding="none">
        <div className="divide-y divide-border">
          {news.map((item, index) => (
            <a
              key={index}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block px-4 py-3 transition-colors hover:bg-foreground/5"
            >
              <Text variant="body" className="mb-1">
                {item.title}
              </Text>
              <div className="flex items-center gap-2">
                <Text variant="body" color="muted" className="text-xs">
                  {item.source}
                </Text>
                <Text variant="body" color="muted" className="text-xs">
                  •
                </Text>
                <Text variant="body" color="muted" className="text-xs">
                  {formatDate(item.publishedAt)}
                </Text>
              </div>
            </a>
          ))}
        </div>
      </Card>
    </section>
  );
}

function formatDate(date: Date): string {
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (diffInSeconds < 3600) {
    return `${Math.floor(diffInSeconds / 60)}m ago`;
  }
  if (diffInSeconds < 86400) {
    return `${Math.floor(diffInSeconds / 3600)}h ago`;
  }
  if (diffInSeconds < 604800) {
    return `${Math.floor(diffInSeconds / 86400)}d ago`;
  }

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}
