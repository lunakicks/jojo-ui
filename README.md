# jojo-ui

Personal [shadcn/ui](https://ui.shadcn.com) registry — reusable components you can install into any project with the shadcn CLI.

## Components

| Item | Install |
| --- | --- |
| Navigation Drawer | `npx shadcn@latest add lunakicks/jojo-ui/navigation-drawer` |
| Date Picker | `npx shadcn@latest add lunakicks/jojo-ui/date-picker` |
| Calendar | `npx shadcn@latest add lunakicks/jojo-ui/calendar` |
| Popover | `npx shadcn@latest add lunakicks/jojo-ui/popover` |
| Sheet | `npx shadcn@latest add lunakicks/jojo-ui/sheet` |
| Button | `npx shadcn@latest add lunakicks/jojo-ui/button` |
| `cn` utils | `npx shadcn@latest add lunakicks/jojo-ui/utils` |

> If your GitHub username is not `lunakicks`, update `homepage` and every `lunakicks/jojo-ui/…` address in `registry.json`, then re-push.

## One-time publish

```bash
cd ~/repositories/jojo-ui
gh auth refresh -h github.com   # if needed
gh repo create jojo-ui --public --source=. --remote=origin --push
```

Or create the empty repo on GitHub, then:

```bash
git remote add origin git@github.com:YOUR_USER/jojo-ui.git
git push -u origin main
```

## Install in a project

From any app that already has shadcn (`components.json`):

```bash
npx shadcn@latest add lunakicks/jojo-ui/navigation-drawer
```

That pulls `navigation-drawer` plus its registry deps (`sheet`, `button`, `utils`).

Validate the registry after pushing:

```bash
npx shadcn@latest registry validate lunakicks/jojo-ui
npx shadcn@latest list lunakicks/jojo-ui
```

## Usage

```tsx
"use client"

import { useState } from "react"
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  NavigationDrawer,
  NavigationDrawerTrigger,
  NavigationDrawerContent,
  NavigationDrawerHeader,
  NavigationDrawerTitle,
  NavigationDrawerDescription,
  NavigationDrawerBody,
  NavigationDrawerFooter,
  useNavigationDrawer,
} from "@/components/ui/navigation-drawer"

export function AppMenu() {
  const [open, setOpen] = useState(false)

  return (
    <NavigationDrawer open={open} onOpenChange={setOpen}>
      <NavigationDrawerTrigger render={<Button variant="outline" size="icon" />}>
        <Menu />
      </NavigationDrawerTrigger>
      <NavigationDrawerContent>
        <NavigationDrawerHeader>
          <NavigationDrawerTitle>Menu</NavigationDrawerTitle>
          <NavigationDrawerDescription>Navigate the app.</NavigationDrawerDescription>
        </NavigationDrawerHeader>
        <NavigationDrawerBody>
          {/* Section links: close the drawer on navigate */}
          <NavLink href="/home">Home</NavLink>
        </NavigationDrawerBody>
        <NavigationDrawerFooter>
          {/* Theme toggles etc. — leave the drawer open */}
        </NavigationDrawerFooter>
      </NavigationDrawerContent>
    </NavigationDrawer>
  )
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  const { close } = useNavigationDrawer()
  return (
    <a href={href} onClick={close}>
      {children}
    </a>
  )
}
```

## Adding more components

1. Drop the file under `components/ui/` (or `lib/`, `hooks/`, …).
2. Register it in root `registry.json`.
3. Commit and push — no build server required for GitHub registries.

## Requirements for consumers

- A shadcn project (`components.json`)
- Prefer **base-nova** / Base UI if installing `sheet` + `navigation-drawer` from this registry (they match that stack)
