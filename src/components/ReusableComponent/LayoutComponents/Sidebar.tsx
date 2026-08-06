'use client'
import Spotlight from '@/icons/Spotlight'
import { usePathname } from 'next/navigation'
import React from 'react'
import { sidebarData } from '@/lib/data'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import Link from 'next/link'
import { UserButton } from '@clerk/nextjs'
import ThemeToggle from './ThemeToggle'
import { cn } from '@/lib/utils'

const Sidebar = () => {
  const pathname = usePathname()

  return (
    <div className="sticky top-0 flex h-screen w-18 flex-col border-r border-border bg-background py-6 sm:w-64">
      <Link
        href="/home"
        className="flex items-center gap-2.5 px-4 sm:px-6"
      >
        <div className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-border bg-primary/5">
          <Spotlight />
        </div>
        <span className="hidden text-lg font-semibold tracking-tight sm:inline">
          Spotlight
        </span>
      </Link>

      <nav className="mt-10 flex flex-1 flex-col gap-1 px-2 sm:px-3">
        <p className="hidden px-3 pb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground sm:block">
          Workspace
        </p>
        {sidebarData.map((item) => {
          const isActive = pathname.includes(item.link)

          return (
            <TooltipProvider key={item.id}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Link
                    href={item.link}
                    className={cn(
                      'flex items-center justify-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors sm:justify-start',
                      isActive
                        ? 'bg-primary/10 text-primary'
                        : 'text-muted-foreground hover:bg-primary/5 hover:text-foreground'
                    )}
                  >
                    <item.icon className="h-4 w-4 shrink-0" />
                    <span className="hidden sm:inline">{item.title}</span>
                  </Link>
                </TooltipTrigger>
                <TooltipContent side="right" className="sm:hidden">
                  <span className="text-sm">{item.title}</span>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          )
        })}
      </nav>

      <div className="flex items-center justify-center gap-3 border-t border-border px-4 pt-4 sm:justify-between sm:px-6">
        <div className="hidden items-center gap-2 sm:flex">
          <UserButton />
          <span className="text-sm text-muted-foreground">Account</span>
        </div>
        <div className="flex items-center gap-1 sm:hidden">
          <UserButton />
        </div>
        <ThemeToggle />
      </div>
    </div>
  )
}

export default Sidebar
