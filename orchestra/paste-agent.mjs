/**
 * paste-agent.mjs
 * Wkleja prompt do aktywnego pola agenta Cursora przez schowek (Ctrl+V).
 * Znacznie szybsze i niezawodniejsze niż keyboard.type().
 *
 * Użycie: node orchestra/paste-agent.mjs "treść promptu"
 */

import { keyboard, Key, sleep } from '@nut-tree-fork/nut-js'
import { exec } from 'child_process'
import { promisify } from 'util'

const execAsync = promisify(exec)
keyboard.config.autoDelayMs = 30

const PROMPT = process.argv[2]
if (!PROMPT) { console.error('Podaj prompt jako argument'); process.exit(1) }

async function setClipboard(text) {
  // PowerShell Set-Clipboard
  const escaped = text.replace(/'/g, "''")
  await execAsync(`powershell -NoProfile -WindowStyle Hidden -Command "Set-Clipboard -Value '${escaped}'"`)
}

async function focusCursor() {
  const ps = `$p=Get-Process|Where-Object{($_.Name-like'*cursor*'-or$_.MainWindowTitle-like'*barbershop*')-and$_.MainWindowHandle-ne 0}|Select-Object -First 1;if(-not $p){exit 1};Add-Type -TypeDefinition 'using System;using System.Runtime.InteropServices;public class W{[DllImport("user32.dll")]public static extern bool SetForegroundWindow(IntPtr h);[DllImport("user32.dll")]public static extern bool ShowWindow(IntPtr h,int n);}';[W]::ShowWindow($p.MainWindowHandle,9);[W]::SetForegroundWindow($p.MainWindowHandle);Write-Host OK`
  await execAsync(`powershell -NoProfile -WindowStyle Hidden -Command "${ps}"`)
  await sleep(1000)
}

async function main() {
  console.log('📋 Kopiuję prompt do schowka...')
  await setClipboard(PROMPT)

  console.log('🎯 Focusuję Cursor...')
  await focusCursor()

  console.log('📌 Ctrl+V — wklejam...')
  await keyboard.pressKey(Key.LeftControl, Key.V)
  await keyboard.releaseKey(Key.LeftControl, Key.V)
  await sleep(300)

  console.log('↵ Enter — submittuję...')
  await keyboard.pressKey(Key.Enter)
  await keyboard.releaseKey(Key.Enter)

  console.log('✅ Gotowe!')
}

main().catch(e => { console.error('❌', e.message); process.exit(1) })
