import { Link, Route, Routes } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import SiteFooter from '@/components/site-footer'
import SiteHeader from '@/components/site-header'
import { LoginPage, RegisterPage } from '@/pages/auth'
import FeaturesPage from '@/pages/features'
import Home from '@/pages/home'
import InfoPage from '@/pages/info-page'
import TasksPage from '@/pages/tasks'

function NotFound() {
  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col items-center px-6 py-32 text-center">
      <p className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">
        404
      </p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight">
        Page not found
      </h1>
      <p className="mt-4 max-w-md text-muted-foreground">
        The page you&rsquo;re looking for doesn&rsquo;t exist or has been
        moved.
      </p>
      <Button asChild className="mt-8 rounded-full">
        <Link to="/">Back to home</Link>
      </Button>
    </section>
  )
}

function App() {
  return (
    <div className="flex min-h-svh flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/features" element={<FeaturesPage />} />
          <Route path="/tasks" element={<TasksPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route
            path="/about"
            element={
              <InfoPage
                title="About Workly"
                description="An intelligent, AI-powered workspace that helps teams manage projects, organize tasks, collaborate efficiently and automate everyday workflows from a single platform."
              >
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  Unlike traditional task management tools, Workly integrates
                  AI capabilities that understand workspace context and help
                  you perform operations using natural language — create
                  tasks, assign responsibilities, summarize project progress,
                  identify blockers and receive actionable recommendations.
                </p>
              </InfoPage>
            }
          />
          <Route
            path="/pricing"
            element={
              <InfoPage
                title="Pricing"
                description="Simple pricing for teams of every size. Start free, upgrade when your team grows."
              >
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  Detailed plans are on the way. In the meantime, you can{' '}
                  <Link
                    to="/register"
                    className="font-medium text-primary hover:underline"
                  >
                    create a free workspace
                  </Link>{' '}
                  and try everything Workly has to offer.
                </p>
              </InfoPage>
            }
          />
          <Route
            path="/resources"
            element={
              <InfoPage
                title="Resources"
                description="Guides, documentation and best practices for getting the most out of Workly."
              >
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  The resource library is coming soon. Explore the{' '}
                  <Link
                    to="/features"
                    className="font-medium text-primary hover:underline"
                  >
                    features overview
                  </Link>{' '}
                  to see what&rsquo;s possible today.
                </p>
              </InfoPage>
            }
          />
          <Route
            path="/contact"
            element={
              <InfoPage
                title="Contact"
                description="Questions, feedback or just want to say hello? We'd love to hear from you."
              >
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  Reach us any time at{' '}
                  <span className="font-medium text-foreground">
                    hello@workly.app
                  </span>
                  .
                </p>
              </InfoPage>
            }
          />
          <Route
            path="/privacy"
            element={
              <InfoPage
                title="Privacy Policy"
                description="Workly respects your privacy. This page will outline how data is collected and used."
              >
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  The full policy will be published before the product
                  launches.
                </p>
              </InfoPage>
            }
          />
          <Route
            path="/terms"
            element={
              <InfoPage
                title="Terms of Service"
                description="The terms that govern the use of Workly."
              >
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  The full terms will be published before the product
                  launches.
                </p>
              </InfoPage>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <SiteFooter />
    </div>
  )
}

export default App
