import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'

const cardLink =
  'flex items-center gap-2 rounded-md bg-black/[0.03] px-3 py-1.5 text-base text-gray-950 transition-shadow hover:shadow-md max-md:w-full max-md:justify-center dark:bg-white/5 dark:text-gray-100'

function App() {
  const [count, setCount] = useState(0)

  return (
    <main className="mx-auto flex min-h-svh w-full max-w-[1126px] flex-col border-x border-gray-200 text-center dark:border-gray-700">
      <section className="flex flex-1 flex-col items-center justify-center gap-6 px-5 py-8">
        <div className="relative">
          <img
            src={heroImg}
            width="170"
            height="179"
            className="relative z-0 mx-auto w-[170px]"
            alt=""
          />
          <img
            src={reactLogo}
            className="absolute inset-x-0 top-[34px] z-10 mx-auto h-7 [transform:perspective(2000px)_rotateZ(300deg)_rotateX(44deg)_rotateY(39deg)_scale(1.4)]"
            alt="React logo"
          />
          <img
            src={viteLogo}
            className="absolute inset-x-0 top-[107px] z-0 mx-auto h-[26px] [transform:perspective(2000px)_rotateZ(300deg)_rotateX(40deg)_rotateY(39deg)_scale(0.8)]"
            alt="Vite logo"
          />
        </div>

        <div>
          <h1 className="my-8 text-[56px] font-medium tracking-[-1.68px] text-gray-950 max-md:text-4xl dark:text-gray-100">
            Get started
          </h1>
          <p className="text-gray-500 dark:text-gray-400">
            Edit{' '}
            <code className="rounded bg-gray-100 px-2 py-1 font-mono text-[15px] text-gray-950 dark:bg-gray-800 dark:text-gray-100">
              src/App.jsx
            </code>{' '}
            and save to test{' '}
            <code className="rounded bg-gray-100 px-2 py-1 font-mono text-[15px] text-gray-950 dark:bg-gray-800 dark:text-gray-100">
              HMR
            </code>
          </p>
        </div>

        <button
          type="button"
          onClick={() => setCount((count) => count + 1)}
          className="mb-6 inline-flex rounded-md border-2 border-transparent bg-purple-500/10 px-2.5 py-1 font-mono text-base text-purple-600 transition-colors hover:border-purple-500/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-600 dark:bg-purple-400/15 dark:text-purple-400"
        >
          Count is {count}
        </button>
      </section>

      <section className="flex flex-col border-t border-gray-200 text-left max-md:text-center dark:border-gray-700 md:flex-row">
        <div className="flex-1 border-b border-gray-200 p-8 dark:border-gray-700 md:border-b-0 md:border-r">
          <svg
            className="mb-4 size-[22px]"
            role="presentation"
            aria-hidden="true"
          >
            <use href="/icons.svg#documentation-icon" />
          </svg>
          <h2 className="mb-2 text-2xl font-medium tracking-tight text-gray-950 dark:text-gray-100">
            Documentation
          </h2>
          <p className="text-gray-500 dark:text-gray-400">
            Your questions, answered
          </p>
          <ul className="mt-8 flex list-none flex-wrap gap-2 p-0 max-md:justify-center">
            <li className="max-md:basis-[calc(50%-8px)]">
              <a href="https://vite.dev/" target="_blank" className={cardLink}>
                <img className="h-[18px]" src={viteLogo} alt="" />
                Explore Vite
              </a>
            </li>
            <li className="max-md:basis-[calc(50%-8px)]">
              <a href="https://react.dev/" target="_blank" className={cardLink}>
                <img className="h-[18px]" src={reactLogo} alt="" />
                Learn more
              </a>
            </li>
          </ul>
        </div>

        <div className="flex-1 p-8">
          <svg
            className="mb-4 size-[22px]"
            role="presentation"
            aria-hidden="true"
          >
            <use href="/icons.svg#social-icon" />
          </svg>
          <h2 className="mb-2 text-2xl font-medium tracking-tight text-gray-950 dark:text-gray-100">
            Connect with us
          </h2>
          <p className="text-gray-500 dark:text-gray-400">
            Join the Vite community
          </p>
          <ul className="mt-8 flex list-none flex-wrap gap-2 p-0 max-md:justify-center">
            <li className="max-md:basis-[calc(50%-8px)]">
              <a
                href="https://github.com/vitejs/vite"
                target="_blank"
                className={cardLink}
              >
                <svg
                  className="size-[18px] dark:invert dark:brightness-200"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon" />
                </svg>
                GitHub
              </a>
            </li>
            <li className="max-md:basis-[calc(50%-8px)]">
              <a
                href="https://chat.vite.dev/"
                target="_blank"
                className={cardLink}
              >
                <svg
                  className="size-[18px] dark:invert dark:brightness-200"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon" />
                </svg>
                Discord
              </a>
            </li>
            <li className="max-md:basis-[calc(50%-8px)]">
              <a href="https://x.com/vite_js" target="_blank" className={cardLink}>
                <svg
                  className="size-[18px] dark:invert dark:brightness-200"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon" />
                </svg>
                X.com
              </a>
            </li>
            <li className="max-md:basis-[calc(50%-8px)]">
              <a
                href="https://bsky.app/profile/vite.dev"
                target="_blank"
                className={cardLink}
              >
                <svg
                  className="size-[18px] dark:invert dark:brightness-200"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#bluesky-icon" />
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="h-22 border-t border-gray-200 max-md:h-12 dark:border-gray-700" />
    </main>
  )
}

export default App
