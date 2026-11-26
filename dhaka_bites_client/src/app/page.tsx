import Link from "next/link";
import { MapPin, Search, ShieldCheck, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="border-b bg-gradient-to-b from-orange-50/70 to-background py-16 md:py-24">
        <div className="container mx-auto max-w-5xl px-4 text-center">
          <Badge variant="secondary" className="mb-4 text-orange-700 bg-orange-100">
            University Project • Community Dining Guide for Dhaka
          </Badge>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
            Discover Honest Food Reviews Across <span className="text-orange-600">Dhaka</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base text-muted-foreground sm:text-lg">
            Explore restaurants from Dhanmondi to Gulshan, compare detailed ratings on taste,
            portion size, hygiene, and value for money, and share your dining experiences.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button size="lg" className="bg-orange-600 hover:bg-orange-700 text-white" asChild>
              <Link href="/map">
                <MapPin className="mr-2 h-4 w-4" />
                Explore Dhaka Map
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/explore">
                <Search className="mr-2 h-4 w-4" />
                Browse Restaurants
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Core Pillars Preview */}
      <section className="container mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-6 md:grid-cols-3">
          <Card>
            <CardHeader>
              <MapPin className="h-8 w-8 text-orange-600 mb-2" />
              <CardTitle>Interactive Dhaka Map</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Powered by OpenStreetMap and Leaflet. Filter spots by neighborhood, cuisine, and
              budget range.
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Star className="h-8 w-8 text-orange-600 mb-2" />
              <CardTitle>7-Point Detailed Ratings</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Rate food quality, taste, portion size, service, cleanliness, atmosphere, and value
              for money—one review per account per restaurant.
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <ShieldCheck className="h-8 w-8 text-orange-600 mb-2" />
              <CardTitle>Transparent Verification Demo</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Demonstrates email verification and a QR-based mobile camera check without storing
              biometric data.
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}