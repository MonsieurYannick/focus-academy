import { Component, type ReactNode } from 'react'

export interface GraphicsSupport {
  /** WebGL 2 utilisable (contexte créé et non perdu). */
  ok: boolean
  /** Rendu sur le processeur (SwiftShader, Microsoft Basic Render Driver…) : fonctionne mais lentement. */
  software: boolean
  /** Classe de carte graphique, pour choisir la qualité de départ. */
  tier: 'software' | 'integrated' | 'dedicated' | 'unknown'
  renderer: string
  reason: string
}

let cached: GraphicsSupport | null = null

/**
 * Teste réellement WebGL 2 : certains pilotes créent un contexte qui est aussitôt perdu
 * (cas des Mac non officiellement pris en charge par leur version de macOS).
 */
export function graphicsSupport(): GraphicsSupport {
  if (cached) return cached
  try {
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl2')
    if (!gl) cached = { ok: false, software: false, tier: 'unknown', renderer: '', reason: 'WebGL 2 désactivé par le navigateur' }
    else if (gl.isContextLost()) cached = { ok: false, software: false, tier: 'unknown', renderer: '', reason: 'Contexte WebGL perdu dès sa création (pilote graphique)' }
    else {
      const info = gl.getExtension('WEBGL_debug_renderer_info')
      const renderer = String(info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER))
      const software = isSoftware(renderer)
      cached = { ok: true, software, tier: classify(renderer, software), renderer, reason: '' }
      gl.getExtension('WEBGL_lose_context')?.loseContext()
    }
  } catch (error) {
    cached = { ok: false, software: false, tier: 'unknown', renderer: '', reason: error instanceof Error ? error.message : String(error) }
  }
  return cached
}

/** Vrai si la 3D est calculée par le processeur. */
export const isSoftware = (renderer: string) => /swiftshader|llvmpipe|software|basic render|softpipe|warp/i.test(renderer)

/**
 * Classe la carte graphique d'après la chaîne ANGLE, par ex. sous Windows :
 * « ANGLE (Intel, Intel(R) UHD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11) ».
 */
export function classify(renderer: string, software = false): GraphicsSupport['tier'] {
  if (software) return 'software'
  if (/nvidia|geforce|quadro|rtx|gtx|radeon\s*(rx|pro)|intel\(r\)?\s*arc|\barc\s+a\d/i.test(renderer)) return 'dedicated'
  if (/intel|iris|uhd|hd graphics|radeon\(tm\)\s*graphics|radeon graphics|vega\s*\d+|adreno|mali|powervr/i.test(renderer)) return 'integrated'
  if (/apple m\d/i.test(renderer)) return 'dedicated'
  return 'unknown'
}

export function webglAvailable() {
  return graphicsSupport().ok
}

function browserName() {
  const agent = navigator.userAgent
  if (/Edg\//.test(agent)) return 'edge'
  if (/Chrome\//.test(agent)) return 'chrome'
  if (/Firefox\//.test(agent)) return 'firefox'
  if (/Safari\//.test(agent)) return 'safari'
  return 'other'
}

const isWindows = () => /Windows/i.test(navigator.userAgent)

function Fallback({ detail, onRetry }: { detail?: string; onRetry: () => void }) {
  const browser = browserName()
  const chromium = browser === 'chrome' || browser === 'edge'
  const settings = browser === 'edge' ? 'edge://settings/system' : 'chrome://settings/system'
  return <div className="grid h-full place-items-center overflow-y-auto p-6">
    <div className="max-w-md text-left">
      <div className="text-[15px] font-semibold text-ink">La 3D ne peut pas démarrer sur cet ordinateur</div>
      <p className="mt-2 text-[13px] leading-relaxed text-mute">Le studio a besoin de la 3D du navigateur (WebGL 2), et la carte graphique ne la fournit pas ici. Le reste de l’interface fonctionne : réglages, posemètre et missions.</p>
      {isWindows() ? <ol className="mt-3 grid list-decimal gap-1.5 pl-5 text-[13px] leading-relaxed text-soft">
        <li>Ouvrez <b>Microsoft Edge</b> ou <b>Google Chrome</b> à jour (Edge est déjà installé sur Windows).</li>
        <li>Dans <span className="font-mono text-[12px]">{chromium ? settings : 'chrome://settings/system'}</span>, activez « Utiliser l’accélération graphique si disponible », puis relancez le navigateur.</li>
        <li>Mettez à jour le pilote graphique : Windows Update, puis « Mises à jour facultatives », ou le site d’Intel, d’AMD ou de NVIDIA. Si le Gestionnaire de périphériques affiche « Microsoft Basic Display Adapter », aucun pilote n’est installé.</li>
        <li>Ordinateur avec deux cartes graphiques : dans Paramètres, puis Système, Écran et Graphiques, choisissez « Hautes performances » pour le navigateur.</li>
      </ol> : <ol className="mt-3 grid list-decimal gap-1.5 pl-5 text-[13px] leading-relaxed text-soft">
        <li>Activez l’accélération matérielle dans les réglages du navigateur{chromium ? <> (<span className="font-mono text-[12px]">{settings}</span>)</> : null}, puis relancez-le.</li>
        <li>Essayez un autre navigateur à jour : Chrome, Edge, Firefox ou Safari.</li>
        <li>Mettez à jour le système et les pilotes graphiques.</li>
      </ol>}
      <p className="mt-3 text-[12px] leading-relaxed text-mute">Si rien n’y fait, montrez ce message à votre formateur avec le détail ci-dessous.</p>
      <div className="mt-3 flex items-center gap-3">
        <button type="button" onClick={onRetry} className="rounded-lg bg-accent px-3 py-1.5 text-[13px] font-semibold text-black">Réessayer</button>
        {detail && <span className="font-mono text-[11px] text-mute">{detail}</span>}
      </div>
    </div>
  </div>
}

/** Empêche une erreur WebGL de faire disparaître toute l'interface, et propose de réessayer. */
export class WebGLGuard extends Component<{ children: ReactNode }, { error: string | null; attempt: number }> {
  state = { error: graphicsSupport().ok ? null : graphicsSupport().reason, attempt: 0 }

  static getDerivedStateFromError(error: unknown) {
    return { error: error instanceof Error ? error.message : String(error) }
  }

  private container: HTMLDivElement | null = null

  private onLost = (event: Event) => {
    const canvas = (event as CustomEvent<HTMLCanvasElement>).detail
    if (canvas && this.container && !this.container.contains(canvas)) return
    this.setState({ error: 'Contexte WebGL perdu (carte graphique saturée ou pilote instable)' })
  }

  componentDidMount() {
    window.addEventListener('focus-webgl-lost', this.onLost)
  }

  componentWillUnmount() {
    window.removeEventListener('focus-webgl-lost', this.onLost)
  }

  retry = () => {
    cached = null
    const support = graphicsSupport()
    this.setState((state) => ({ error: support.ok ? null : support.reason, attempt: state.attempt + 1 }))
  }

  render() {
    if (this.state.error) return <Fallback detail={this.state.error} onRetry={this.retry} />
    return <div key={this.state.attempt} ref={(element) => { this.container = element }} className="h-full w-full">{this.props.children}</div>
  }
}

/**
 * À brancher sur `onCreated` des Canvas : signale une vraie perte de contexte au garde de la vue.
 * Une perte provoquée par la fermeture de la vue (canvas retiré de la page) est ignorée.
 */
export function watchContextLoss(canvas: HTMLCanvasElement) {
  canvas.addEventListener('webglcontextlost', (event) => {
    event.preventDefault()
    window.setTimeout(() => {
      if (!canvas.isConnected) return
      window.dispatchEvent(new CustomEvent('focus-webgl-lost', { detail: canvas }))
    }, 100)
  })
}
