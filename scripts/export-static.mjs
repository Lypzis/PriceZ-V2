import { spawn } from "node:child_process"
import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import { buildPresetCalculatorRoutes, calculators } from "../src/data/calculators.js"

const __dirname = dirname(fileURLToPath(import.meta.url))
const projectRoot = join(__dirname, "..")
const distSsrDir = join(projectRoot, "dist", "ssr")
const clientDir = join(distSsrDir, "client")
const staticDir = join(projectRoot, "dist", "static")
const serverEntry = join(distSsrDir, "index.js")
const port = 4310
const origin = `http://127.0.0.1:${port}`
const locales = ["en", "pt-br"]

const routes = [
  "/",
  "/404",
  ...buildLocalizedRoutes(),
]

let serverProcess
let serverExitError

main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})

function buildLocalizedRoutes () {
  const basePages = [
    "",
    "about",
    "privacy-policy",
    "terms",
    "contact",
    "fee-assumptions",
    "compare-marketplaces",
    "bundle-pricing-calculator",
    "ad-spend-roas-calculator",
    "discount-impact-calculator"
  ]

  return locales.flatMap((locale) => [
    ...basePages.map((page) => (page ? `/${locale}/${page}` : `/${locale}`)),
    ...calculators.map((calculator) => `/${locale}/calculators/${calculator.slug}`),
    ...buildPresetCalculatorRoutes([locale])
  ])
}

function resetOutputDir () {
  rmSync(staticDir, { recursive: true, force: true })
  cpSync(clientDir, staticDir, { recursive: true })
}

function startServer () {
  const child = spawn(process.execPath, [serverEntry], {
    cwd: projectRoot,
    env: {
      ...process.env,
      PORT: String(port)
    },
    stdio: ["ignore", "pipe", "pipe"]
  })

  child.stdout.on("data", () => {})
  child.stderr.on("data", (chunk) => {
    process.stderr.write(chunk)
  })
  child.once("exit", (code, signal) => {
    if (code === 0 && signal === null) {
      return
    }

    serverExitError = new Error(
      `Static export SSR server exited early (code: ${code ?? "null"}, signal: ${signal ?? "null"}).`
    )
  })

  return child
}

async function waitForServer () {
  const maxAttempts = 50

  for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
    if (serverExitError) {
      throw serverExitError
    }

    try {
      const response = await fetch(`${origin}/en`)

      if (response.ok) {
        return
      }
    } catch {
      // Ignore boot races and keep polling.
    }

    await new Promise((resolve) => setTimeout(resolve, 200))
  }

  if (serverExitError) {
    throw serverExitError
  }

  throw new Error("Static export could not reach the local SSR server.")
}

async function exportRoutes () {
  for (const route of routes) {
    const response = await fetch(`${origin}${route}`)

    if (!response.ok) {
      throw new Error(`Static export failed for ${route}: ${response.status}`)
    }

    const html = await response.text()
    const outputPath = resolveOutputPath(route)

    mkdirSync(dirname(outputPath), { recursive: true })
    writeFileSync(outputPath, html)
  }
}

function resolveOutputPath (route) {
  if (route === "/") {
    return join(staticDir, "index.html")
  }

  if (route === "/404") {
    return join(staticDir, "404.html")
  }

  return join(staticDir, route.replace(/^\/+/, ""), "index.html")
}

async function stopServer () {
  if (
    !serverProcess ||
    serverProcess.killed ||
    serverProcess.exitCode !== null ||
    serverProcess.signalCode !== null
  ) {
    return
  }

  await new Promise((resolve) => {
    serverProcess.once("exit", () => resolve())
    serverProcess.kill("SIGTERM")
  })
}

async function main () {
  try {
    resetOutputDir()
    serverProcess = startServer()
    await waitForServer()
    await exportRoutes()
  } finally {
    await stopServer()
  }
}
