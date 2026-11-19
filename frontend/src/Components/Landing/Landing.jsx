import { Link } from 'react-router-dom'
import { landingAssets } from './assets'
import AnimatedLogo from './AnimatedLogo.jsx'
import React from 'react'

function Landing() {
  const [progress, setProgress] = React.useState(0)

  return (
    <>
      <div className="fixed w-3/4 h-20 bg-black text-white inset-0 z-50 flex items-center justify-center">
        <input
          type="range"
          className="w-1/2"
          min="0"
          max="1"
          step="0.01"
          value={progress}
          onChange={(event) => setProgress(Number(event.target.value))}
        />
      </div>
      <main className="relative barlow isolate min-h-screen overflow-hidden bg-linear-to-b  from-p_0 to-[#BF0359] px-6 text-bg_0">
        <header className="mx-auto flex max-w-6xl items-center justify-between py-6">
          <Link to="/" aria-label="JWL home">
            <div />
          </Link>

          <nav className="flex items-center gap-5 text-sm">
            <Link to="/login" className="font-semibold hover:opacity-70">
              Log in
            </Link>
            <Link
              to="/register"
              className="rounded-full bg-bg_0 px-4 py-2 font-semibold text-white transition-transform hover:scale-105"
            >
              Sign up
            </Link>
          </nav>
        </header>

        <section className="mx-auto flex min-h-[75vh] max-w-6xl flex-col items-center justify-center text-center">
          <p className="mb-6 rounded-full border border-bg_0/30 px-4 py-2 text-xs font-bold uppercase tracking-[0.3em]">
            Your music, your space
          </p>
          <h1 className="flex flex-col justify-center items-center max-w-5xl text-5xl font-black leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">
            Turn it up.
            {/* <img src={landingAssets.logo} alt="JWL" className="scale-1200 w-25 h-auto -hue-rotate-80 brightness-50 -z-1 mix-blend-multiply opacity-50" /> */}
            <div className="relative scale-1200 w-25 h-auto left-50">
              <AnimatedLogo progress={progress} />
            </div>
            Make it yours.
          </h1>
          <p className="mt-6 max-w-xl text-base font-medium text-bg_0/75 sm:text-lg">
            Find your next favorite track and make every listen your own.
          </p>
          <Link
            to="/app"
            className="mt-9 rounded-full bg-bg_0 px-7 py-4 font-bold text-white transition-transform hover:scale-105"
          >
            Open the player <span aria-hidden="true">→</span>
          </Link>
        </section>
      </main >
    </>
  )
}

export default Landing
