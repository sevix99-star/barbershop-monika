/**
 * trigger-cursor.mjs
 * Automatycznie aktywuje Cursor i wkleja prompt do agenta.
 * Używa @nut-tree-fork/nut-js (GUI automation) + Win32 API (focus window).
 *
 * Użycie: node orchestra/trigger-cursor.mjs [opcjonalny prompt]
 */

import { keyboard, Key, sleep } from '@nut-tree-fork/nut-js'
import { exec } from 'child_process'
import { promisify } from 'util'
import { readFileSync, existsSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'

const execAsync = promisify(exec)
const __dir = dirname(fileURLToPath(import.meta.url))
const ROOT = join(__dir, '..')

// ── Prompt domyślny (z CURSOR_TASKS.md lub argumentu CLI) ──
const cliPrompt = process.argv[2]
const DEFAULT_PROMPT =
  'Przeczytaj CURSOR_TASKS.md i wykonaj wszystkie zadania z sekcji "Priority 1" po kolei. ' +
  'Zacznij od mobile responsiveness (breakpoint < 640px), potem hover states, potem ARIA labels. ' +
  'Nie przerywaj, pracuj autonomicznie aż do końca listy.'

const PROMPT = cliPrompt || DEFAULT_PROMPT

// ── Konfiguracja ──
keyboard.config.autoDelayMs = 25   // szybkie pisanie

// ─────────────────────────────────────────────────────────
// 1. Znajdź i sfocusuj okno Cursor (Win32 SetForegroundWindow)
// ─────────────────────────────────────────────────────────
async function focusCursor() {
  const ps = `
$proc = Get-Process | Where-Object {
  $_.Name -like '*cursor*' -or $_.MainWindowTitle -like '*barbershop-monika*'
} | Where-Object { $_.MainWindowHandle -ne 0 } | Select-Object -First 1

if (-not $proc) { exit 1 }

Add-Type -TypeDefinition @'
using System;
using System.Runtime.InteropServices;
public class Win32 {
  [DllImport("user32.dll")] public static extern bool SetForegroundWindow(IntPtr h);
  [DllImport("user32.dll")] public static extern bool ShowWindow(IntPtr h, int n);
  [DllImport("user32.dll")] public static extern IntPtr SetFocus(IntPtr h);
}
'@
[Win32]::ShowWindow($proc.MainWindowHandle, 9)   # SW_RESTORE
[Win32]::SetForegroundWindow($proc.MainWindowHandle)
Write-Host "FOCUSED: $($proc.MainWindowTitle)"
`
  const { stdout, stderr } = await execAsync(`powershell -NoProfile -Command "${ps.replace(/"/g, '\\"')}"`)
  if (stdout.includes('FOCUSED')) {
    console.log(`✅ Cursor sfocusowany: ${stdout.trim().split('\n').pop()}`)
    return true
  }
  // fallback — użyj AppActivate przez WScript
  await execAsync(`powershell -Command "(New-Object -ComObject WScript.Shell).AppActivate('Cursor')"`)
  return false
}

// ─────────────────────────────────────────────────────────
// 2. Otwórz nowy agent panel w Cursor (Ctrl+Shift+L)
// ─────────────────────────────────────────────────────────
async function openNewAgent() {
  await keyboard.pressKey(Key.LeftControl, Key.LeftShift, Key.L)
  await keyboard.releaseKey(Key.LeftControl, Key.LeftShift, Key.L)
  await sleep(800)
}

// ─────────────────────────────────────────────────────────
// 3. Wyczyść pole agenta i wpisz prompt
// ─────────────────────────────────────────────────────────
async function typePrompt(text) {
  // Zaznacz wszystko i usuń (czyszczenie pola)
  await keyboard.pressKey(Key.LeftControl, Key.A)
  await keyboard.releaseKey(Key.LeftControl, Key.A)
  await sleep(100)
  await keyboard.pressKey(Key.Delete)
  await keyboard.releaseKey(Key.Delete)
  await sleep(100)

  // Wpisz prompt
  await keyboard.type(text)
  await sleep(300)
}

// ─────────────────────────────────────────────────────────
// 4. Submit (Enter)
// ─────────────────────────────────────────────────────────
async function submitPrompt() {
  await keyboard.pressKey(Key.Enter)
  await keyboard.releaseKey(Key.Enter)
}

// ─────────────────────────────────────────────────────────
// MAIN
// ─────────────────────────────────────────────────────────
async function main() {
  console.log('\n🎭 ORKIESTRATOR — trigger-cursor.mjs')
  console.log('━'.repeat(50))
  console.log(`📝 Prompt: ${PROMPT.slice(0, 80)}...`)
  console.log('━'.repeat(50))

  try {
    console.log('\n[1/4] Focusuję Cursor...')
    await focusCursor()
    await sleep(1500)

    console.log('[2/4] Otwieram nowy agent (Ctrl+Shift+L)...')
    await openNewAgent()
    await sleep(1200)

    console.log('[3/4] Wpisuję prompt...')
    await typePrompt(PROMPT)

    console.log('[4/4] Submittuję (Enter)...')
    await submitPrompt()

    console.log('\n✅ Gotowe! Cursor agent uruchomiony.')
    console.log('   Cursor pracuje nad CURSOR_TASKS.md Priority 1.\n')
  } catch (err) {
    console.error('\n❌ Błąd:', err.message)
    console.error('   Upewnij się że Cursor jest otwarty z projektem barbershop-monika.')
    process.exit(1)
  }
}

main()
