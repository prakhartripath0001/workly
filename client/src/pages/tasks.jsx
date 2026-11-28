import { useState } from 'react'
import { cn } from 'cn'
import { statusClass, tasks as initialTasks } from '@/lib/data'

function TasksPage() {
  const [tasks, setTasks] = useState(initialTasks)

  const toggle = (id) => {
    setTasks((current) =>
      current.map((task) =>
        task.id === id
          ? {
              ...task,
              status: task.status === 'Completed' ? 'In Progress' : 'Completed',
            }
          : task
      )
    )
  }

  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-24">
      <div className="max-w-2xl">
        <h1 className="text-4xl font-semibold tracking-tight">Tasks</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Your recent work. Click a task to toggle its completion.
        </p>

        <ul className="mt-10 divide-y rounded-xl bg-card ring-1 ring-foreground/10">
          {tasks.map((task) => {
            const done = task.status === 'Completed'
            return (
              <li key={task.id}>
                <button
                  type="button"
                  onClick={() => toggle(task.id)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-muted/60"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={cn(
                        'flex size-5 items-center justify-center rounded-md border text-[10px] font-bold text-white transition-colors',
                        done
                          ? 'border-primary bg-primary'
                          : 'border-input bg-card'
                      )}
                      aria-hidden="true"
                    >
                      {done ? '✓' : ''}
                    </span>
                    <span
                      className={cn(
                        'text-sm font-medium',
                        done && 'text-muted-foreground line-through'
                      )}
                    >
                      {task.name}
                    </span>
                  </div>
                  <span
                    className={cn(
                      'rounded-full px-2.5 py-1 text-xs font-medium whitespace-nowrap',
                      statusClass[task.status]
                    )}
                  >
                    {task.status}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export default TasksPage
