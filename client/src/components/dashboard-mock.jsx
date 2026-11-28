import {
  BarChart3,
  FolderKanban,
  Home,
  ListChecks,
  Settings,
  Users,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { cn } from 'cn'
import { stats, statusClass, tasks } from '@/lib/data'

const sidebarNav = [
  { label: 'Home', icon: Home, active: true },
  { label: 'Projects', icon: FolderKanban },
  { label: 'Tasks', icon: ListChecks },
  { label: 'Team', icon: Users },
  { label: 'Reports', icon: BarChart3 },
  { label: 'Settings', icon: Settings },
]

function DashboardMock() {
  return (
    <div className="overflow-hidden rounded-2xl bg-card text-left shadow-xl ring-1 ring-black/5">
      <div className="grid sm:grid-cols-[210px_1fr]">
        <aside className="hidden flex-col bg-sidebar p-5 sm:flex">
          <div className="flex items-center gap-2 px-2 pb-6">
            <span className="flex size-7 items-center justify-center rounded-md bg-secondary text-sm font-bold text-primary">
              W
            </span>
            <span className="text-base font-semibold text-sidebar-foreground">
              Workly
            </span>
          </div>

          <nav className="flex flex-col gap-1">
            {sidebarNav.map((item) => (
              <span
                key={item.label}
                className={cn(
                  'flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm',
                  item.active
                    ? 'bg-sidebar-accent font-medium text-sidebar-accent-foreground'
                    : 'text-sidebar-foreground'
                )}
              >
                <item.icon className="size-4" />
                {item.label}
              </span>
            ))}
          </nav>
        </aside>

        <div className="bg-[#f5f5f4] p-6">
          <h3 className="text-xl font-semibold tracking-tight">
            Good morning, Alex
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Here&rsquo;s what&rsquo;s happening in your workspace.
          </p>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl bg-card p-4 ring-1 ring-black/5"
              >
                <p className="text-2xl font-semibold tracking-tight">
                  {stat.value}
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-4 rounded-xl bg-card p-5 ring-1 ring-black/5">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold">Recent tasks</p>
              <Link
                to="/tasks"
                className="flex items-center gap-1 text-sm font-medium text-primary hover:underline"
              >
                View all →
              </Link>
            </div>

            <ul className="mt-4 divide-y">
              {tasks.map((task) => (
                <li
                  key={task.id}
                  className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={cn(
                        'flex size-8 items-center justify-center rounded-lg',
                        task.iconClass
                      )}
                    >
                      <task.icon className="size-4" />
                    </span>
                    <span className="text-sm font-medium">{task.name}</span>
                  </div>
                  <span
                    className={cn(
                      'rounded-full px-2.5 py-1 text-xs font-medium whitespace-nowrap',
                      statusClass[task.status]
                    )}
                  >
                    {task.status}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DashboardMock
