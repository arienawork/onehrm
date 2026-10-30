# React, Tailwind and shadcn setup

This site is currently a static HTML/CSS/JavaScript site, so React components cannot run in it directly. The live landing page uses a native canvas equivalent of the particles background instead.

To use `components/ui/particles-bg.tsx` in a React project, create a new Next.js TypeScript app with Tailwind and shadcn:

```bash
npx create-next-app@latest onehrm-react --typescript --tailwind --app
cd onehrm-react
npx shadcn@latest init
```

Choose the default `components/ui` location when shadcn asks for the components path. Keeping reusable UI primitives in `components/ui` gives all pages a predictable import path such as `@/components/ui/particles-bg`.

Then copy `components/ui/particles-bg.tsx` into that project and render it inside a `relative` section:

```tsx
import ParticlesComponent from "@/components/ui/particles-bg";

export function FeaturesSection() {
  return (
    <section className="relative overflow-hidden">
      <ParticlesComponent />
      <div className="relative z-10">...</div>
    </section>
  );
}
```
