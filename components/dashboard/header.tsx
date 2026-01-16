import { Text } from "@/components/ui";

interface DashboardHeaderProps {
  favoriteSymbols?: string[];
}

export function DashboardHeader({
  favoriteSymbols = [],
}: DashboardHeaderProps) {
  return (
    <header className="mb-12">
      <Text as="h1" variant="display">
        Assets
      </Text>
      {favoriteSymbols.length > 0 && (
        <Text variant="bodySmall" className="text-muted mt-2">
          Tracking {favoriteSymbols.length} favorite
          {favoriteSymbols.length !== 1 ? "s" : ""}
        </Text>
      )}
    </header>
  );
}
