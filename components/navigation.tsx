"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Text } from "@/components/ui/text";
import { useAuth } from "@/lib/auth/auth-context";
import { Button } from "@/components/ui/button";

export function Navigation() {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  const links = [
    { href: "/dashboard", label: "Dashboard" },
    { href: "/explore", label: "Explorer" },
    { href: "/favorites", label: "Favorites" },
    { href: "/profile", label: "Profile" },
  ];

  return (
    <nav className="sticky top-0 z-50 border-b border-border/30 bg-surface/80 backdrop-blur-lg shadow-sm">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="flex h-16 items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 transition-opacity hover:opacity-80"
          >
            <Text variant="bodyLarge" className="font-bold text-primary">
              Stypto
            </Text>
          </Link>

          <div className="flex items-center gap-8">
            {user ? (
              <>
                {links.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={
                        isActive
                          ? "text-sm font-semibold text-primary transition-colors border-b-2 border-primary pb-1"
                          : "text-sm font-medium text-muted transition-colors hover:text-primary"
                      }
                    >
                      {link.label}
                    </Link>
                  );
                })}
                <div className="flex items-center gap-4 ml-4 pl-4 border-l border-border">
                  <Text variant="bodySmall" className="text-muted">
                    {user.displayName}
                  </Text>
                  <Button
                    variant="ghost"
                    onClick={() => logout()}
                    className="text-sm"
                  >
                    Logout
                  </Button>
                </div>
              </>
            ) : (
              <div className="flex items-center gap-4">
                <Link
                  href="/login"
                  className="text-sm font-medium text-muted transition-colors hover:text-primary"
                >
                  Sign in
                </Link>
                <Link href="/signup">
                  <Button variant="primary" className="text-sm">
                    Get Started
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
