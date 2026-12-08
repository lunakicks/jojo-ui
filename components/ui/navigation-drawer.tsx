"use client"

/**
 * Portable shadcn Navigation Drawer (base-nova / Base UI).
 *
 * Drop into another shadcn project alongside:
 *   - components/ui/sheet.tsx
 *   - components/ui/button.tsx
 *   - lib/utils.ts (cn)
 *
 * Or install deps first: `npx shadcn@latest add sheet button`
 *
 * Composition:
 *   NavigationDrawer
 *   ├── NavigationDrawerTrigger
 *   └── NavigationDrawerContent
 *       ├── NavigationDrawerHeader
 *       │   ├── NavigationDrawerTitle
 *       │   └── NavigationDrawerDescription
 *       ├── NavigationDrawerBody
 *       └── NavigationDrawerFooter
 *
 * @example
 * ```tsx
 * const [open, setOpen] = useState(false)
 *
 * <NavigationDrawer open={open} onOpenChange={setOpen}>
 *   <NavigationDrawerTrigger render={<Button variant="outline" size="icon" />}>
 *     <Menu />
 *   </NavigationDrawerTrigger>
 *   <NavigationDrawerContent>
 *     <NavigationDrawerHeader>
 *       <NavigationDrawerTitle>Menu</NavigationDrawerTitle>
 *       <NavigationDrawerDescription>Navigate the app.</NavigationDrawerDescription>
 *     </NavigationDrawerHeader>
 *     <NavigationDrawerBody>
 *       <a href="/home" onClick={() => setOpen(false)}>Home</a>
 *     </NavigationDrawerBody>
 *     <NavigationDrawerFooter>
 *       <ThemeToggle />
 *     </NavigationDrawerFooter>
 *   </NavigationDrawerContent>
 * </NavigationDrawer>
 * ```
 */

import * as React from "react"
import { Dialog as SheetPrimitive } from "@base-ui/react/dialog"
import { cn } from "@/lib/utils"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

type NavigationDrawerContextValue = {
  open: boolean
  setOpen: (open: boolean) => void
  close: () => void
}

const NavigationDrawerContext =
  React.createContext<NavigationDrawerContextValue | null>(null)

function useNavigationDrawer() {
  const ctx = React.useContext(NavigationDrawerContext)
  if (!ctx) {
    throw new Error("useNavigationDrawer must be used within <NavigationDrawer>")
  }
  return ctx
}

function NavigationDrawer({
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  children,
  ...props
}: Omit<SheetPrimitive.Root.Props, "open" | "defaultOpen" | "onOpenChange"> & {
  open?: boolean
  defaultOpen?: boolean
  /** Accepts either Base UI's `(open, details)` or a simple `(open) => void`. */
  onOpenChange?:
    | SheetPrimitive.Root.Props["onOpenChange"]
    | ((open: boolean) => void)
}) {
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen)
  const isControlled = openProp !== undefined
  const open = isControlled ? !!openProp : uncontrolledOpen

  const emitOpenChange = React.useCallback(
    (next: boolean, eventDetails?: SheetPrimitive.Root.ChangeEventDetails) => {
      if (!isControlled) setUncontrolledOpen(next)
      if (!onOpenChange) return
      // Supports React setState `(open) => void` and Base UI `(open, details) => void`.
      ;(onOpenChange as (open: boolean, details?: SheetPrimitive.Root.ChangeEventDetails) => void)(
        next,
        eventDetails
      )
    },
    [isControlled, onOpenChange]
  )

  const setOpen = React.useCallback(
    (next: boolean) => emitOpenChange(next),
    [emitOpenChange]
  )

  const value = React.useMemo(
    () => ({ open, setOpen, close: () => setOpen(false) }),
    [open, setOpen]
  )

  return (
    <NavigationDrawerContext.Provider value={value}>
      <Sheet
        data-slot="navigation-drawer"
        open={open}
        onOpenChange={emitOpenChange}
        {...props}
      >
        {children}
      </Sheet>
    </NavigationDrawerContext.Provider>
  )
}

function NavigationDrawerTrigger({
  ...props
}: React.ComponentProps<typeof SheetTrigger>) {
  return <SheetTrigger data-slot="navigation-drawer-trigger" {...props} />
}

function NavigationDrawerClose({
  ...props
}: React.ComponentProps<typeof SheetClose>) {
  return <SheetClose data-slot="navigation-drawer-close" {...props} />
}

function NavigationDrawerContent({
  className,
  side = "right",
  children,
  ...props
}: React.ComponentProps<typeof SheetContent>) {
  return (
    <SheetContent
      data-slot="navigation-drawer-content"
      side={side}
      className={cn(
        "bg-secondary text-foreground gap-0 p-0 sm:max-w-sm",
        className
      )}
      {...props}
    >
      {children}
    </SheetContent>
  )
}

function NavigationDrawerHeader({
  className,
  ...props
}: React.ComponentProps<typeof SheetHeader>) {
  return (
    <SheetHeader
      data-slot="navigation-drawer-header"
      className={cn("border-border shrink-0 border-b pr-12", className)}
      {...props}
    />
  )
}

function NavigationDrawerFooter({
  className,
  ...props
}: React.ComponentProps<typeof SheetFooter>) {
  return (
    <SheetFooter
      data-slot="navigation-drawer-footer"
      className={cn("border-border shrink-0 gap-2 border-t", className)}
      {...props}
    />
  )
}

function NavigationDrawerBody({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="navigation-drawer-body"
      className={cn(
        "flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-4",
        className
      )}
      {...props}
    />
  )
}

function NavigationDrawerTitle({
  className,
  ...props
}: React.ComponentProps<typeof SheetTitle>) {
  return (
    <SheetTitle
      data-slot="navigation-drawer-title"
      className={cn(className)}
      {...props}
    />
  )
}

function NavigationDrawerDescription({
  className,
  ...props
}: React.ComponentProps<typeof SheetDescription>) {
  return (
    <SheetDescription
      data-slot="navigation-drawer-description"
      className={cn(className)}
      {...props}
    />
  )
}

/**
 * Helper for section/footer links: closes the drawer on click by default.
 * Pass `closeOnNavigate={false}` for controls that should keep it open
 * (context switchers, theme toggles, etc.).
 */
function NavigationDrawerLink({
  className,
  closeOnNavigate = true,
  onClick,
  ...props
}: React.ComponentProps<"a"> & { closeOnNavigate?: boolean }) {
  const { close } = useNavigationDrawer()
  return (
    <a
      data-slot="navigation-drawer-link"
      className={cn(className)}
      onClick={(event) => {
        onClick?.(event)
        if (!event.defaultPrevented && closeOnNavigate) close()
      }}
      {...props}
    />
  )
}

export {
  NavigationDrawer,
  NavigationDrawerTrigger,
  NavigationDrawerClose,
  NavigationDrawerContent,
  NavigationDrawerHeader,
  NavigationDrawerFooter,
  NavigationDrawerBody,
  NavigationDrawerTitle,
  NavigationDrawerDescription,
  NavigationDrawerLink,
  useNavigationDrawer,
}
