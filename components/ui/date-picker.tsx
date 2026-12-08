"use client"

import * as React from "react"
import { CalendarDays } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { cn } from "@/lib/utils"

function formatLocalDate(date: Date): string {
  const y = date.getFullYear()
  const m = `${date.getMonth() + 1}`.padStart(2, "0")
  const d = `${date.getDate()}`.padStart(2, "0")
  return `${y}-${m}-${d}`
}

function parseLocalDate(value: string): Date {
  const [y, m, d] = value.split("-").map(Number)
  return new Date(y, (m ?? 1) - 1, d ?? 1)
}

export type DatePickerProps = {
  value?: string
  onChange?: (value: string) => void
  placeholder?: string
  disabled?: boolean
  /** YYYY-MM-DD; days before this are disabled. */
  min?: string
  /** YYYY-MM-DD; days after this are disabled. */
  max?: string
  className?: string
  align?: "start" | "center" | "end"
}

/**
 * Date picker built from Popover + Calendar. Value is a local YYYY-MM-DD string.
 */
function DatePicker({
  value,
  onChange,
  placeholder = "Pick a date",
  disabled = false,
  min,
  max,
  className,
  align = "start",
}: DatePickerProps) {
  const [open, setOpen] = React.useState(false)
  const selected = value ? parseLocalDate(value) : undefined
  const label = selected
    ? selected.toLocaleDateString(undefined, {
        weekday: "short",
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : placeholder

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        disabled={disabled}
        render={
          <Button
            type="button"
            variant="outline"
            disabled={disabled}
            className={cn(
              "h-auto w-full justify-start gap-2 px-3.5 py-2.5 font-normal",
              !value && "text-muted-foreground",
              className
            )}
          />
        }
      >
        <CalendarDays size={16} aria-hidden="true" />
        <span suppressHydrationWarning>{label}</span>
      </PopoverTrigger>
      <PopoverContent align={align} className="w-auto p-0">
        <Calendar
          mode="single"
          selected={selected}
          defaultMonth={selected}
          disabled={[
            ...(min ? [{ before: parseLocalDate(min) }] : []),
            ...(max ? [{ after: parseLocalDate(max) }] : []),
          ]}
          onSelect={(picked) => {
            if (picked) {
              onChange?.(formatLocalDate(picked))
              setOpen(false)
            }
          }}
        />
      </PopoverContent>
    </Popover>
  )
}

export { DatePicker, formatLocalDate, parseLocalDate }
