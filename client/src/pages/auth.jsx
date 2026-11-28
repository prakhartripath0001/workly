import { ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

function AuthForm({ title, description, submitLabel, alternatePrompt, alternateTo, alternateLabel }) {
  const [submitted, setSubmitted] = useState(false)

  return (
    <section className="mx-auto flex w-full max-w-6xl justify-center px-6 py-24">
      <Card className="w-full max-w-sm gap-4">
        <CardHeader>
          <CardTitle className="text-2xl font-semibold tracking-tight">
            {title}
          </CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent>
          {submitted ? (
            <p className="rounded-lg bg-muted p-4 text-sm text-muted-foreground">
              This is a demo — the backend isn&rsquo;t connected yet. Head back
              to the{' '}
              <Link to="/" className="font-medium text-primary hover:underline">
                home page
              </Link>{' '}
              to explore the rest of the app.
            </p>
          ) : (
            <form
              className="flex flex-col gap-4"
              onSubmit={(event) => {
                event.preventDefault()
                setSubmitted(true)
              }}
            >
              <div className="flex flex-col gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@company.com"
                  required
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" required />
              </div>
              <Button type="submit" className="mt-2">
                {submitLabel}
                <ArrowRight data-icon="inline-end" />
              </Button>
              <p className="text-center text-sm text-muted-foreground">
                {alternatePrompt}{' '}
                <Link
                  to={alternateTo}
                  className="font-medium text-primary hover:underline"
                >
                  {alternateLabel}
                </Link>
              </p>
            </form>
          )}
        </CardContent>
      </Card>
    </section>
  )
}

export function LoginPage() {
  return (
    <AuthForm
      title="Welcome back"
      description="Log in to your Workly workspace."
      submitLabel="Log in"
      alternatePrompt="Don't have an account?"
      alternateTo="/register"
      alternateLabel="Get started"
    />
  )
}

export function RegisterPage() {
  return (
    <AuthForm
      title="Create your workspace"
      description="Get started with Workly for free."
      submitLabel="Create workspace"
      alternatePrompt="Already have an account?"
      alternateTo="/login"
      alternateLabel="Log in"
    />
  )
}
