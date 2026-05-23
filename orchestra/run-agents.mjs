/**
 * run-agents.mjs
 * Uruchamia sekwencyjnie N agentów Cursora z różnymi promptami.
 * Każdy agent dostaje własny tab (Ctrl+Shift+L).
 */

import { keyboard, Key, sleep } from '@nut-tree-fork/nut-js'
import { exec } from 'child_process'
import { promisify } from 'util'

const execAsync = promisify(exec)
keyboard.config.autoDelayMs = 20

const AGENTS = [
  {
    name: 'Agent 1 — Animacje + Kalendarz + Toast',
    prompt:
      'Wykonaj 3 zadania z CURSOR_TASKS.md (Priority 2). ' +
      '1) Fade-in on scroll: stwórz src/hooks/useFadeIn.js z IntersectionObserver (threshold 0.15, klasa fade-in-visible), ' +
      'dodaj .fade-in-section { opacity:0; transform:translateY(20px); transition:opacity 0.5s ease,transform 0.5s ease } ' +
      '.fade-in-visible { opacity:1; transform:none } do paper.css, ' +
      'owiń każdą sekcję (Hero, ServicesSection, AboutSection, BookingSection, MapSection) w useFadeIn. ' +
      '2) Calendar.jsx — podświetl komórki bieżącego tygodnia (poniedziałek–niedziela) delikatnym tłem var(--paper-dk). ' +
      '3) Toast po rezerwacji: stwórz src/components/Toast.jsx (sepia styl, 3s auto-hide, aria-live=polite), ' +
      'wywołaj go z BookingForm.jsx po addBooking. ' +
      'Na końcu uruchom npm run build i upewnij się że 0 błędów.',
  },
  {
    name: 'Agent 2 — Print + Fonts',
    prompt:
      'Wykonaj 2 zadania z CURSOR_TASKS.md (Priority 2). ' +
      '1) Print stylesheet dla AdminPanel: w paper.css dodaj @media print { ' +
      '.btn-vintage, .btn-ghost, [aria-label*="Eksportuj"], [aria-label*="Wróć"] { display:none !important } ' +
      'body { background: white; color: black } ' +
      'table { border-collapse: collapse } th,td { border: 1px solid #333; padding: 4px 8px } }. ' +
      '2) Zoptymalizuj Google Fonts w index.html: dodaj <link rel=preload> dla Big Shoulders Display i IM Fell English, ' +
      'do istniejącego <link href=fonts.googleapis...> dodaj &display=swap jeśli go nie ma. ' +
      'Na końcu uruchom npm run build i upewnij się że 0 błędów.',
  },
]

async function focusCursor() {
  const ps = `
$proc = Get-Process | Where-Object {
  ($_.Name -like '*cursor*' -or $_.MainWindowTitle -like '*barbershop*') -and $_.MainWindowHandle -ne 0
} | Select-Object -First 1
if (-not $proc) { exit 1 }
Add-Type -TypeDefinition @'
using System; using System.Runtime.InteropServices;
public class W { [DllImport("user32.dll")] public static extern bool SetForegroundWindow(IntPtr h); [DllImport("user32.dll")] public static extern bool ShowWindow(IntPtr h,int n); }
'@
[W]::ShowWindow($proc.MainWindowHandle, 9); [W]::SetForegroundWindow($proc.MainWindowHandle)
Write-Host "OK"
`
  await execAsync(`powershell -NoProfile -WindowStyle Hidden -Command "${ps.replace(/\n/g, ' ').replace(/"/g, '\\"')}"`)
  await sleep(1500)
}

async function openNewAgentTab() {
  await keyboard.pressKey(Key.LeftControl, Key.LeftShift, Key.L)
  await keyboard.releaseKey(Key.LeftControl, Key.LeftShift, Key.L)
  await sleep(1200)
}

async function typeAndSubmit(text) {
  await keyboard.pressKey(Key.LeftControl, Key.A)
  await keyboard.releaseKey(Key.LeftControl, Key.A)
  await sleep(80)
  await keyboard.pressKey(Key.Delete)
  await keyboard.releaseKey(Key.Delete)
  await sleep(80)
  await keyboard.type(text)
  await sleep(400)
  await keyboard.pressKey(Key.Enter)
  await keyboard.releaseKey(Key.Enter)
}

async function main() {
  console.log('\n🎭 MULTI-AGENT ORCHESTRATOR')
  console.log('━'.repeat(50))

  for (let i = 0; i < AGENTS.length; i++) {
    const agent = AGENTS[i]
    console.log(`\n[${i + 1}/${AGENTS.length}] ${agent.name}`)

    console.log('  → focus Cursor...')
    await focusCursor()

    console.log('  → nowy tab agenta (Ctrl+Shift+L)...')
    await openNewAgentTab()

    console.log('  → wpisuję prompt...')
    await typeAndSubmit(agent.prompt)

    console.log(`  ✅ Agent ${i + 1} uruchomiony`)

    if (i < AGENTS.length - 1) {
      console.log('  ⏳ Czekam 4s przed kolejnym agentem...')
      await sleep(4000)
    }
  }

  console.log('\n✅ Wszystkie agenty uruchomione!\n')
}

main().catch(e => { console.error('❌', e.message); process.exit(1) })
