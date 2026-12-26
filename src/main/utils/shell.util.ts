import { shell, app } from 'electron'
import { is } from '@electron-toolkit/utils'

// Thin wrapper over `shell.openExternal` from Electron that only allows certain URLs schemes (e.g., http, https, mailto)
export async function openExternal(url: string): Promise<void> {
  // Security: Only allow http, https, and mailto protocols
  const allowedProtocols = ['http:', 'https:', 'mailto:']
  let urlObj: URL
  try {
    urlObj = new URL(url)
  } catch {
    throw new Error(`Invalid URL: ${url}`)
  }

  if (!allowedProtocols.includes(urlObj.protocol)) {
    throw new Error(`Protocol ${urlObj.protocol} is not allowed`)
  }

  await shell.openExternal(url)
}

// Relaunch the app and exit the current instance
export function restartApp(): void {
  //If in development mode, exit immediately, otherwise relaunch the app
  // In development mode, an app exit also terminates the local development server, so on next app launch it displays an empty window
  if (!is.dev) {
    app.relaunch()
  }
  app.releaseSingleInstanceLock() // Release the single instance lock before exiting
  app.exit(0)
}
