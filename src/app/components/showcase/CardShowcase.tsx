import { MoreHorizontalIcon, BookmarkIcon, HeartIcon, ShareIcon, MapPinIcon, StarIcon, ArrowRightIcon, ClockIcon } from "lucide-react";
import { Button } from "../ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter, CardAction } from "../ui/card";
import { Badge } from "../ui/badge";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Separator } from "../ui/separator";
import { ImageWithFallback } from "../figma/ImageWithFallback";

/* ─────────────────────────────────────────────
   Section wrapper
───────────────────────────────────────────── */
function Section({ title, children, cols = 2 }: {
  title: string;
  children: React.ReactNode;
  cols?: 1 | 2 | 3;
}) {
  const grid = { 1: "grid-cols-1", 2: "md:grid-cols-2", 3: "md:grid-cols-2 lg:grid-cols-3" }[cols];
  return (
    <div className="flex flex-col gap-4">
      <p className="text-muted-foreground text-xs uppercase tracking-widest">{title}</p>
      <div className={`grid gap-4 ${grid}`}>{children}</div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Image URLs
───────────────────────────────────────────── */
const IMG = {
  sofa:       "https://images.unsplash.com/photo-1567016376408-0226e4d0c1ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwYXJjaGl0ZWN0dXJlJTIwaW50ZXJpb3IlMjBkZXNpZ258ZW58MXx8fHwxNzgyNTQ2MTY4fDA&ixlib=rb-4.1.0&q=80&w=800",
  stairs:     "https://images.unsplash.com/photo-1520529890308-f503006340b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxtaW5pbWFsJTIwYXJjaGl0ZWN0dXJlJTIwaW50ZXJpb3IlMjBkZXNpZ258ZW58MXx8fHwxNzgyNTQ2MTY4fDA&ixlib=rb-4.1.0&q=80&w=800",
  chairs:     "https://images.unsplash.com/photo-1716467278688-5b7fc38e3ca7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxtaW5pbWFsJTIwYXJjaGl0ZWN0dXJlJTIwaW50ZXJpb3IlMjBkZXNpZ258ZW58MXx8fHwxNzgyNTQ2MTY4fDA&ixlib=rb-4.1.0&q=80&w=800",
  staircase:  "https://images.unsplash.com/photo-1601993957728-1e56ab70c5a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw2fHxtaW5pbWFsJTIwYXJjaGl0ZWN0dXJlJTIwaW50ZXJpb3IlMjBkZXNpZ258ZW58MXx8fHwxNzgyNTQ2MTY4fDA&ixlib=rb-4.1.0&q=80&w=800",
  mountain1:  "https://images.unsplash.com/photo-1626948688703-0136bc0a90da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmF2ZWwlMjBsYW5kc2NhcGUlMjBtb3VudGFpbiUyMG5hdHVyZXxlbnwxfHx8fDE3ODI1NDYxNzN8MA&ixlib=rb-4.1.0&q=80&w=800",
  mountain2:  "https://images.unsplash.com/photo-1596226799589-ea489243e102?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHx0cmF2ZWwlMjBsYW5kc2NhcGUlMjBtb3VudGFpbiUyMG5hdHVyZXxlbnwxfHx8fDE3ODI1NDYxNzN8MA&ixlib=rb-4.1.0&q=80&w=800",
  mountain3:  "https://images.unsplash.com/photo-1616190866710-09c4b5e7c38f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHx0cmF2ZWwlMjBsYW5kc2NhcGUlMjBtb3VudGFpbiUyMG5hdHVyZXxlbnwxfHx8fDE3ODI1NDYxNzN8MA&ixlib=rb-4.1.0&q=80&w=800",
  bottles:    "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9kdWN0JTIwbWluaW1hbCUyMGZsYXQlMjBsYXklMjBwaG90b2dyYXBoeXxlbnwxfHx8fDE3ODI1NDYxNzJ8MA&ixlib=rb-4.1.0&q=80&w=800",
  watch:      "https://images.unsplash.com/photo-1568752172055-6961c4146efd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxwcm9kdWN0JTIwbWluaW1hbCUyMGZsYXQlMjBsYXklMjBwaG90b2dyYXBoeXxlbnwxfHx8fDE3ODI1NDYxNzJ8MA&ixlib=rb-4.1.0&q=80&w=800",
};

/* ─────────────────────────────────────────────
   Image-only cover card (no overlay)
───────────────────────────────────────────── */
function CoverCard({ src, alt, title, description, tag }: {
  src: string; alt: string; title: string; description: string; tag: string;
}) {
  return (
    <Card className="overflow-hidden">
      <div className="aspect-video w-full overflow-hidden">
        <ImageWithFallback
          src={src}
          alt={alt}
          className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
        />
      </div>
      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <CardTitle>{title}</CardTitle>
          <Badge variant="secondary">{tag}</Badge>
        </div>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardFooter className="flex justify-between">
        <Button variant="ghost" size="sm" className="gap-1.5">
          <HeartIcon className="size-4" /> Like
        </Button>
        <Button variant="ghost" size="sm" className="gap-1.5">
          <BookmarkIcon className="size-4" /> Save
        </Button>
        <Button variant="ghost" size="sm" className="gap-1.5">
          <ShareIcon className="size-4" /> Share
        </Button>
      </CardFooter>
    </Card>
  );
}

/* ─────────────────────────────────────────────
   Overlay card (text on top of image)
───────────────────────────────────────────── */
function OverlayCard({ src, alt, title, location, tag }: {
  src: string; alt: string; title: string; location: string; tag: string;
}) {
  return (
    <Card className="overflow-hidden">
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <ImageWithFallback
          src={src}
          alt={alt}
          className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
        />
        {/* gradient overlay */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        {/* top badge */}
        <div className="absolute top-3 left-3">
          <Badge className="bg-background/80 text-foreground backdrop-blur-sm border">
            {tag}
          </Badge>
        </div>
        {/* bottom text */}
        <div className="absolute right-0 bottom-0 left-0 p-4 text-white">
          <p className="font-semibold leading-tight">{title}</p>
          <p className="mt-1 flex items-center gap-1 text-xs text-white/80">
            <MapPinIcon className="size-3" /> {location}
          </p>
        </div>
      </div>
    </Card>
  );
}

/* ─────────────────────────────────────────────
   Horizontal card (image left, content right)
───────────────────────────────────────────── */
function HorizontalCard({ src, alt, title, description, tag, time }: {
  src: string; alt: string; title: string; description: string; tag: string; time: string;
}) {
  return (
    <Card className="overflow-hidden">
      <div className="flex">
        <div className="w-36 shrink-0 overflow-hidden">
          <ImageWithFallback
            src={src}
            alt={alt}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="flex flex-1 flex-col justify-between p-4">
          <div className="flex flex-col gap-1.5">
            <Badge variant="outline" className="w-fit">{tag}</Badge>
            <p className="text-sm font-medium leading-snug">{title}</p>
            <p className="text-muted-foreground line-clamp-2 text-xs">{description}</p>
          </div>
          <div className="flex items-center gap-1 mt-2">
            <ClockIcon className="text-muted-foreground size-3" />
            <span className="text-muted-foreground text-xs">{time}</span>
          </div>
        </div>
      </div>
    </Card>
  );
}

/* ─────────────────────────────────────────────
   Product card
───────────────────────────────────────────── */
function ProductCard({ src, alt, name, price, originalPrice, rating, reviews }: {
  src: string; alt: string; name: string; price: string;
  originalPrice?: string; rating: number; reviews: number;
}) {
  return (
    <Card className="overflow-hidden">
      <div className="relative bg-muted aspect-square overflow-hidden">
        <ImageWithFallback
          src={src}
          alt={alt}
          className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
        />
        <Button
          size="icon"
          variant="ghost"
          className="absolute top-2 right-2 size-8 bg-background/80 backdrop-blur-sm hover:bg-background"
        >
          <HeartIcon className="size-4" />
        </Button>
      </div>
      <CardContent className="pt-4 pb-0">
        <p className="text-sm font-medium leading-snug">{name}</p>
        <div className="mt-1 flex items-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <StarIcon
              key={i}
              className={`size-3 ${i < rating ? "fill-primary text-primary" : "text-muted-foreground"}`}
            />
          ))}
          <span className="text-muted-foreground ml-1 text-xs">({reviews})</span>
        </div>
      </CardContent>
      <CardFooter className="flex items-center justify-between pt-3">
        <div className="flex items-baseline gap-2">
          <span className="font-semibold">{price}</span>
          {originalPrice && (
            <span className="text-muted-foreground text-xs line-through">{originalPrice}</span>
          )}
        </div>
        <Button size="sm">Add to cart</Button>
      </CardFooter>
    </Card>
  );
}

/* ─────────────────────────────────────────────
   Profile card with header image (banner)
───────────────────────────────────────────── */
function ProfileCard({ bannerSrc, name, role, location, followers, following }: {
  bannerSrc: string; name: string; role: string; location: string;
  followers: string; following: string;
}) {
  return (
    <Card className="overflow-hidden">
      {/* Banner */}
      <div className="h-28 overflow-hidden">
        <ImageWithFallback
          src={bannerSrc}
          alt="Profile banner"
          className="h-full w-full object-cover"
        />
      </div>
      {/* Avatar overlapping banner */}
      <div className="px-5 pb-0">
        <div className="-mt-8 mb-3">
          <Avatar className="size-16 ring-4 ring-card">
            <AvatarFallback className="text-base">
              {name.split(" ").map((n) => n[0]).join("")}
            </AvatarFallback>
          </Avatar>
        </div>
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="font-semibold leading-tight">{name}</p>
            <p className="text-muted-foreground text-sm">{role}</p>
            <p className="text-muted-foreground mt-0.5 flex items-center gap-1 text-xs">
              <MapPinIcon className="size-3" /> {location}
            </p>
          </div>
          <Button size="sm" className="mt-1">Follow</Button>
        </div>
      </div>
      <Separator className="mt-4" />
      <CardFooter className="flex justify-around pt-3">
        <div className="flex flex-col items-center">
          <span className="font-semibold">{followers}</span>
          <span className="text-muted-foreground text-xs">Followers</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="font-semibold">{following}</span>
          <span className="text-muted-foreground text-xs">Following</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="font-semibold">48</span>
          <span className="text-muted-foreground text-xs">Projects</span>
        </div>
      </CardFooter>
    </Card>
  );
}

/* ─────────────────────────────────────────────
   Existing non-image cards (kept)
───────────────────────────────────────────── */
function BasicCards() {
  return (
    <>
      {/* Basic */}
      <Card>
        <CardHeader>
          <CardTitle>Basic Card</CardTitle>
          <CardDescription>A simple card with header and content.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-sm">
            Cards group related content and actions. They can contain text, images, and interactive elements.
          </p>
        </CardContent>
      </Card>

      {/* With footer */}
      <Card>
        <CardHeader>
          <CardTitle>With Footer</CardTitle>
          <CardDescription>Card with action buttons in the footer.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-sm">
            Use the footer for primary actions related to the card's content.
          </p>
        </CardContent>
        <CardFooter className="flex justify-end gap-2">
          <Button variant="outline" size="sm">Cancel</Button>
          <Button size="sm">Confirm</Button>
        </CardFooter>
      </Card>

      {/* With action slot */}
      <Card>
        <CardHeader>
          <CardTitle>With Action Slot</CardTitle>
          <CardDescription>Header action aligned to the right.</CardDescription>
          <CardAction>
            <Button variant="ghost" size="icon"><MoreHorizontalIcon /></Button>
          </CardAction>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-sm">
            The CardAction slot renders its children in the top-right of the header grid.
          </p>
        </CardContent>
      </Card>

      {/* Stats card */}
      <Card>
        <CardHeader>
          <CardTitle>Monthly Revenue</CardTitle>
          <CardDescription>June 2026</CardDescription>
          <CardAction>
            <Badge variant="default">+12%</Badge>
          </CardAction>
        </CardHeader>
        <CardContent>
          <p className="text-3xl">$48,295</p>
          <p className="text-muted-foreground mt-1 text-sm">+$5,210 from last month</p>
        </CardContent>
        <CardFooter>
          <Button variant="link" size="sm" className="p-0">
            View breakdown <ArrowRightIcon className="ml-1 size-3" />
          </Button>
        </CardFooter>
      </Card>

      {/* Styled */}
      <Card className="bg-primary text-primary-foreground border-0">
        <CardHeader>
          <CardTitle>Styled Card</CardTitle>
          <CardDescription className="text-primary-foreground/70">Custom background via className.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm opacity-90">Cards accept any className for theming without detaching instances.</p>
        </CardContent>
        <CardFooter>
          <Button variant="secondary" size="sm">Learn more</Button>
        </CardFooter>
      </Card>

      {/* Minimal */}
      <Card>
        <CardContent className="pt-6">
          <p className="text-muted-foreground text-sm">A minimal card with only CardContent — no header or footer.</p>
        </CardContent>
      </Card>
    </>
  );
}

/* ─────────────────────────────────────────────
   Root
───────────────────────────────────────────── */
export function CardShowcase() {
  return (
    <div className="flex flex-col gap-10">
      {/* ── Text-only cards ── */}
      <Section title="Text Cards" cols={2}>
        <BasicCards />
      </Section>

      {/* ── Cover image (top image, content below) ── */}
      <Section title="Cover Image — image top, content below" cols={2}>
        <CoverCard
          src={IMG.sofa}
          alt="Minimal interior with leather sofa"
          title="Minimalist Living Room"
          description="Clean lines and neutral tones create a calm, timeless space."
          tag="Interior"
        />
        <CoverCard
          src={IMG.stairs}
          alt="White concrete stairs"
          title="Concrete Architecture"
          description="Raw materials and geometric forms define modern brutalist design."
          tag="Architecture"
        />
      </Section>

      {/* ── Overlay (text on image) ── */}
      <Section title="Overlay — text overlaid on image with gradient" cols={3}>
        <OverlayCard
          src={IMG.mountain1}
          alt="Green mountains"
          title="Ha Giang Loop"
          location="Northern Vietnam"
          tag="Adventure"
        />
        <OverlayCard
          src={IMG.mountain2}
          alt="Forest mountain"
          title="Julian Alps Trail"
          location="Slovenia"
          tag="Hiking"
        />
        <OverlayCard
          src={IMG.mountain3}
          alt="Rocky mountain"
          title="Dolomite Peaks"
          location="South Tyrol, Italy"
          tag="Climbing"
        />
      </Section>

      {/* ── Horizontal (image left, content right) ── */}
      <Section title="Horizontal — image left, content right" cols={2}>
        <HorizontalCard
          src={IMG.chairs}
          alt="Room with chairs"
          title="Scandinavian Interior Trends for 2026"
          description="Soft textures, warm wood tones and muted palettes define the new wave of Nordic design."
          tag="Design"
          time="5 min read"
        />
        <HorizontalCard
          src={IMG.staircase}
          alt="White staircase"
          title="How to Light a Staircase Naturally"
          description="Skylights and open risers can transform a dark vertical space into a luminous focal point."
          tag="Architecture"
          time="3 min read"
        />
      </Section>

      {/* ── Product card ── */}
      <Section title="Product — image, rating, price, action" cols={3}>
        <ProductCard
          src={IMG.bottles}
          alt="Minimalist black and white bottles"
          name="Aesop Parsley Seed Serum"
          price="$78.00"
          originalPrice="$95.00"
          rating={4}
          reviews={128}
        />
        <ProductCard
          src={IMG.watch}
          alt="Black smartwatch"
          name="Nomad Sport Watch Ultra"
          price="$349.00"
          rating={5}
          reviews={64}
        />
        <ProductCard
          src={IMG.chairs}
          alt="Minimal chairs"
          name="Lumi Lounge Chair — Oak"
          price="$1,290.00"
          originalPrice="$1,490.00"
          rating={4}
          reviews={37}
        />
      </Section>

      {/* ── Profile with banner ── */}
      <Section title="Profile — banner image + avatar overlap" cols={2}>
        <ProfileCard
          bannerSrc={IMG.mountain1}
          name="Elena Marchetti"
          role="Senior Product Designer"
          location="Milan, Italy"
          followers="4.2k"
          following="318"
        />
        <ProfileCard
          bannerSrc={IMG.staircase}
          name="Kenji Nakamura"
          role="UI/UX Engineer"
          location="Tokyo, Japan"
          followers="2.9k"
          following="201"
        />
      </Section>
    </div>
  );
}
