import { TuaHorizontalLogo } from "@/components/BrandMark";

export default function HomePage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-warm-white p-8">
      <div className="text-center space-y-4">
        <TuaHorizontalLogo showTagline />
        <p className="text-charcoal/70 text-sm">
          Foundation initialized — building The Ordered Life brick by brick.
        </p>
      </div>
    </main>
  );
}
