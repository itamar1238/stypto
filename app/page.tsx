import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Text } from "@/components/ui/text";
import { Navigation } from "@/components/navigation";
import { HeroSearch } from "@/components/hero-search";

export default function HomePage() {
  const trendingAssets = [
    {
      symbol: "BTC",
      name: "Bitcoin",
      price: "$98,234",
      change: "+5.2%",
      positive: true,
    },
    {
      symbol: "ETH",
      name: "Ethereum",
      price: "$3,456",
      change: "+3.8%",
      positive: true,
    },
    {
      symbol: "SOL",
      name: "Solana",
      price: "$156",
      change: "-1.2%",
      positive: false,
    },
    {
      symbol: "ADA",
      name: "Cardano",
      price: "$0.89",
      change: "+2.1%",
      positive: true,
    },
  ];

  const aiRecommendations = [
    { symbol: "BTC", signal: "Bullish momentum", confidence: "High" },
    { symbol: "ETH", signal: "Strong accumulation", confidence: "Medium" },
    { symbol: "SOL", signal: "Consolidating", confidence: "Medium" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative px-6 pt-24 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-secondary/10 via-background to-primary/10" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />

        <div className="relative max-w-6xl mx-auto text-center">
          <div className="inline-block px-4 py-2 bg-primary/10 rounded-full mb-6">
            <span className="text-sm font-medium text-primary">
              Portfolio tracking, reimagined
            </span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-primary mb-6 leading-tight">
            Track stocks & crypto with clarity
          </h1>

          <p className="text-xl sm:text-2xl text-secondary mb-12 max-w-3xl mx-auto leading-relaxed">
            Real-time insights, AI-powered analysis, and elegant portfolio
            management. Everything you need to make confident decisions.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link href="/dashboard">
              <Button variant="primary" size="md" className="text-base px-8">
                Start Tracking Free
              </Button>
            </Link>
            <Link href="/explore">
              <Button variant="secondary" size="md" className="text-base px-8">
                Explore Assets
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div>
              <div className="text-3xl font-bold text-primary mb-1">1000+</div>
              <div className="text-sm text-muted">Assets tracked</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-1">24/7</div>
              <div className="text-sm text-muted">Real-time data</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-accent mb-1">AI</div>
              <div className="text-sm text-muted">Powered insights</div>
            </div>
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section className="px-6 py-16 bg-surface">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-primary mb-3">
              Find any cryptocurrency
            </h2>
            <p className="text-lg text-secondary">
              Search from thousands of assets with instant results
            </p>
          </div>

          <div className="relative">
            <HeroSearch />
          </div>

          <div className="flex flex-wrap gap-2 justify-center mt-6">
            <Link
              href="/explore?q=BTC"
              className="px-4 py-2 bg-primary/5 hover:bg-primary/10 rounded-xl text-sm text-primary font-medium transition-all"
            >
              Bitcoin
            </Link>
            <Link
              href="/explore?q=ETH"
              className="px-4 py-2 bg-primary/5 hover:bg-primary/10 rounded-xl text-sm text-primary font-medium transition-all"
            >
              Ethereum
            </Link>
            <Link
              href="/explore?q=SOL"
              className="px-4 py-2 bg-primary/5 hover:bg-primary/10 rounded-xl text-sm text-primary font-medium transition-all"
            >
              Solana
            </Link>
            <Link
              href="/explore?q=ADA"
              className="px-4 py-2 bg-primary/5 hover:bg-primary/10 rounded-xl text-sm text-primary font-medium transition-all"
            >
              Cardano
            </Link>
          </div>
        </div>
      </section>

      {/* Trending Assets */}
      <section className="px-6 py-20 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-primary mb-4">
              Trending today
            </h2>
            <p className="text-lg text-secondary">
              Most popular assets on Stypto
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trendingAssets.map((asset) => (
              <Link key={asset.symbol} href={`/asset/${asset.symbol}`}>
                <Card
                  padding="lg"
                  className="hover:shadow-lg transition-all duration-300 cursor-pointer bg-surface border border-border"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-2xl font-bold text-foreground">
                          {asset.symbol}
                        </div>
                        <div className="text-sm text-muted">{asset.name}</div>
                      </div>
                      <div
                        className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                          asset.positive ? "bg-primary/10" : "bg-negative/10"
                        }`}
                      >
                        <svg
                          className={`w-6 h-6 ${
                            asset.positive ? "text-primary" : "text-negative"
                          }`}
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d={
                              asset.positive
                                ? "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                                : "M13 17h8m0 0V9m0 8l-8-8-4 4-6-6"
                            }
                          />
                        </svg>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-border">
                      <div className="flex items-center justify-between">
                        <span className="text-xl font-bold text-foreground">
                          {asset.price}
                        </span>
                        <span
                          className={`text-sm font-semibold ${
                            asset.positive ? "text-positive" : "text-negative"
                          }`}
                        >
                          {asset.change}
                        </span>
                      </div>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link href="/explore">
              <Button variant="secondary" size="md">
                View All Assets
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* AI Recommendations */}
      <section className="px-6 py-20 bg-gradient-to-br from-accent/5 via-background to-primary/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-block px-4 py-2 bg-accent/10 rounded-full mb-4">
              <span className="text-sm font-medium text-accent">
                AI-Powered
              </span>
            </div>
            <h2 className="text-4xl font-bold text-primary mb-4">
              Smart insights, when you need them
            </h2>
            <p className="text-lg text-secondary max-w-2xl mx-auto">
              Our AI analyzes market trends and provides transparent,
              explainable insights to help you make informed decisions
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {aiRecommendations.map((rec) => (
              <Card
                key={rec.symbol}
                padding="lg"
                className="bg-surface border-2 border-accent/20 hover:border-accent/40 transition-all duration-300"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-foreground">
                      {rec.symbol}
                    </span>
                    <span className="px-3 py-1 bg-accent/10 rounded-full text-xs font-semibold text-accent">
                      {rec.confidence}
                    </span>
                  </div>

                  <p className="text-base text-muted">{rec.signal}</p>

                  <Link
                    href={`/asset/${rec.symbol}`}
                    className="inline-flex items-center text-sm font-medium text-accent hover:text-accent/80 transition-colors"
                  >
                    View details
                    <svg
                      className="w-4 h-4 ml-1"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </Link>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-sm text-muted mb-4">
              AI insights are optional and always explainable. We show
              confidence scores and reasoning, never guarantees.
            </p>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="px-6 py-20 bg-surface">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-primary mb-4">
              Everything you need
            </h2>
            <p className="text-lg text-secondary">
              Professional tools for stocks & crypto portfolio management
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20">
              <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center mb-6">
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">
                Real-time tracking
              </h3>
              <p className="text-base text-muted leading-relaxed">
                Monitor your portfolio with live price updates, performance
                metrics, and historical charts
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-gradient-to-br from-accent/5 to-accent/10 border border-accent/20">
              <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center mb-6">
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">
                AI insights
              </h3>
              <p className="text-base text-muted leading-relaxed">
                Get transparent market analysis with confidence scores and clear
                reasoning, never black boxes
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-gradient-to-br from-secondary/5 to-secondary/10 border border-secondary/20">
              <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center mb-6">
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">
                Asset explorer
              </h3>
              <p className="text-base text-muted leading-relaxed">
                Search and discover thousands of cryptocurrencies with instant,
                detailed information
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20">
              <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center mb-6">
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">
                Secure & private
              </h3>
              <p className="text-base text-muted leading-relaxed">
                Your data stays yours. Built with security and privacy as core
                principles from day one
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-gradient-to-br from-accent/5 to-accent/10 border border-accent/20">
              <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center mb-6">
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">
                Lightning fast
              </h3>
              <p className="text-base text-muted leading-relaxed">
                Built for speed with optimized data fetching, caching, and a
                responsive modern interface
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-gradient-to-br from-secondary/5 to-secondary/10 border border-secondary/20">
              <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center mb-6">
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">
                Advanced analytics
              </h3>
              <p className="text-base text-muted leading-relaxed">
                Deep insights into your portfolio performance, asset
                correlations, and market trends
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-24 bg-gradient-to-br from-primary/10 via-accent/5 to-secondary/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl sm:text-6xl font-bold text-primary mb-6">
            Start tracking today
          </h2>
          <p className="text-xl text-secondary mb-12 max-w-2xl mx-auto">
            Join thousands managing their portfolio with clarity and confidence.
            No credit card required.
          </p>
          <Link href="/dashboard">
            <Button
              variant="primary"
              size="md"
              className="text-lg px-12 h-14 shadow-lg hover:shadow-xl"
            >
              Get Started Free
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-16 bg-surface border-t border-border">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-2">
              <div className="text-2xl font-bold text-primary mb-4">Stypto</div>
              <p className="text-base text-muted mb-6 max-w-md">
                Professional stocks & crypto portfolio tracking with real-time
                data, AI insights, and elegant design.
              </p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wide">
                Product
              </h3>
              <ul className="space-y-3">
                <li>
                  <Link
                    href="/dashboard"
                    className="text-base text-muted hover:text-primary transition-colors"
                  >
                    Dashboard
                  </Link>
                </li>
                <li>
                  <Link
                    href="/explore"
                    className="text-base text-muted hover:text-primary transition-colors"
                  >
                    Explorer
                  </Link>
                </li>
                <li>
                  <Link
                    href="/favorites"
                    className="text-base text-muted hover:text-primary transition-colors"
                  >
                    Favorites
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wide">
                Company
              </h3>
              <ul className="space-y-3">
                <li>
                  <Link
                    href="/about"
                    className="text-base text-muted hover:text-primary transition-colors"
                  >
                    About
                  </Link>
                </li>
                <li>
                  <Link
                    href="/privacy"
                    className="text-base text-muted hover:text-primary transition-colors"
                  >
                    Privacy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/terms"
                    className="text-base text-muted hover:text-primary transition-colors"
                  >
                    Terms
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted">
              © 2026 Stypto. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a
                href="#"
                className="text-muted hover:text-primary transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                </svg>
              </a>
              <a
                href="#"
                className="text-muted hover:text-primary transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
