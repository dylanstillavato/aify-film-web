const REPO = 'https://github.com/dylanstillavato/aify-film'
const DESCARGA = `${REPO}/releases/latest/download`

const BLOQUES = [
  {
    titulo: 'Montas tú',
    texto: 'Línea de tiempo con cortes, b-roll, color por clip, música y efectos. Cortas también desde el texto: borras una frase y desaparece del vídeo.',
  },
  {
    titulo: 'Tu Claude propone',
    texto: 'Mientras montas, tu propio Claude te propone ganchos, el caption y las palabras a destacar. Los subtítulos salen palabra a palabra, de tres en tres o por frase.',
  },
  {
    titulo: 'Plantillas y @Social',
    texto: 'Una plantilla por cliente con su letra, su color y sus reglas. Exportas en 9:16, 16:9 o 4:3 y lo programas en @Social sin salir del editor.',
  },
]

// Dibujo de un montaje: notas a mano sobre la timeline y el reel en 9:16.
function DibujoMontaje() {
  return (
    <svg className="landing-dibujo" viewBox="0 0 520 300" role="img" aria-label="Timeline con notas a mano y el reel vertical que sale de ella">
      <defs>
        <marker id="punta" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="var(--text-primary)" />
        </marker>
      </defs>
      <rect x="1" y="1" width="518" height="298" rx="18" fill="var(--bg-card)" stroke="var(--border-color)" />
      <text x="30" y="58" className="landing-mano">gancho: 0:12</text>
      <text x="150" y="104" className="landing-mano landing-mano-roja">corta el silencio</text>
      <rect x="28" y="130" width="300" height="30" rx="6" fill="var(--bg-secondary)" stroke="var(--border-color)" />
      <rect x="32" y="134" width="70" height="22" rx="4" fill="var(--accent-violet)" />
      <rect x="106" y="134" width="52" height="22" rx="4" fill="var(--accent-violet)" opacity="0.75" />
      <rect x="162" y="134" width="20" height="22" rx="4" fill="#E5484D" opacity="0.6" />
      <rect x="186" y="134" width="96" height="22" rx="4" fill="var(--accent-violet)" />
      <rect x="28" y="168" width="300" height="22" rx="6" fill="var(--bg-secondary)" stroke="var(--border-color)" />
      <rect x="32" y="172" width="120" height="14" rx="4" fill="var(--accent-lime)" />
      <rect x="186" y="172" width="80" height="14" rx="4" fill="var(--accent-lime)" />
      <rect x="28" y="198" width="300" height="22" rx="6" fill="var(--bg-secondary)" stroke="var(--border-color)" />
      <path d="M34 209 q 8 -8 16 0 t 16 0 t 16 0 t 16 0 t 16 0 t 16 0 t 16 0 t 16 0 t 16 0 t 16 0 t 16 0 t 16 0 t 16 0 t 16 0 t 16 0 t 16 0 t 16 0 t 16 0" fill="none" stroke="var(--verde)" strokeWidth="2" />
      <rect x="168" y="122" width="2" height="104" fill="#E5484D" />
      <path d="M95 64 C 100 90, 75 110, 68 128" fill="none" stroke="var(--text-primary)" strokeWidth="2" markerEnd="url(#punta)" />
      <path d="M200 112 C 196 118, 180 122, 174 128" fill="none" stroke="var(--text-primary)" strokeWidth="2" markerEnd="url(#punta)" />
      <path d="M332 170 C 360 170, 372 160, 384 150" fill="none" stroke="var(--text-primary)" strokeWidth="2" markerEnd="url(#punta)" />
      <rect x="392" y="30" width="100" height="178" rx="14" fill="var(--text-primary)" />
      <rect x="398" y="36" width="88" height="166" rx="10" fill="var(--accent-violet)" />
      <rect x="410" y="150" width="64" height="12" rx="6" fill="var(--bg-card)" />
      <rect x="418" y="168" width="48" height="12" rx="6" fill="var(--accent-lime)" />
      <circle cx="442" cy="96" r="22" fill="var(--bg-card)" opacity="0.9" />
      <path d="M436 85 L452 96 L436 107 z" fill="var(--accent-violet)" />
      <rect x="330" y="236" width="160" height="38" rx="19" fill="var(--text-primary)" />
      <text x="410" y="260" textAnchor="middle" className="landing-boton-svg">Programar en @Social</text>
    </svg>
  )
}

export default function Landing() {
  return (
    <div className="landing">
      <header className="landing-barra">
        <a className="barra-marca" href="/"><img className="landing-marca" src="/marca/arroba-film-claro.svg" alt="@Film" /></a>
        <nav className="landing-nav">
          <a className="landing-enlace" href="https://pictures.useaify.app">@Pictures</a>
          <a className="landing-enlace" href={REPO}>GitHub</a>
          <a className="landing-enlace landing-abrir" href="#descargar">Descargar</a>
        </nav>
      </header>

      <section className="landing-hero">
        <div className="landing-hero-texto">
          <p className="landing-etiqueta">Para Mac. Gratis y de código abierto.</p>
          <h1>El editor de vídeo para gestores de redes</h1>
          <p className="landing-sub">
            Montas tú, a mano, con línea de tiempo. Tu propio Claude te propone ganchos, subtítulos y caption mientras cortas. Luego lo programas en @Social.
          </p>
          <div className="landing-descargas" id="descargar">
            <a className="landing-boton-azul" href={`${DESCARGA}/aify-film-mac-apple.dmg`}>Descargar para Mac con chip Apple</a>
            <a className="landing-boton-claro" href={`${DESCARGA}/aify-film-mac-intel.dmg`}>Mac con Intel</a>
          </div>
          <p className="landing-nota">
            ¿No sabes cuál es el tuyo? Menú Apple → Acerca de este Mac: si pone «Chip Apple M…», el primero; si pone «Procesador Intel», el segundo. <a href={REPO}>Ver el código en GitHub</a>
          </p>
        </div>
        <DibujoMontaje />
      </section>

      <section className="landing-bloques">
        {BLOQUES.map(b => (
          <article key={b.titulo} className="landing-bloque">
            <h2>{b.titulo}</h2>
            <p>{b.texto}</p>
          </article>
        ))}
      </section>

      <section className="landing-instalar">
        <div className="landing-instalar-texto">
          <p className="landing-etiqueta">Primera vez</p>
          <h2>Cómo abrirlo</h2>
          <ol className="landing-pasos">
            <li>Abre el <strong>.dmg</strong> y arrastra <strong>@Film</strong> a Aplicaciones.</li>
            <li>La primera vez, <strong>clic derecho en @Film → Abrir</strong>. Si macOS no te deja, ve a <strong>Ajustes del Sistema → Privacidad y seguridad</strong> y pulsa <strong>Abrir igualmente</strong>. Pasa porque la app aún no está firmada con Apple.</li>
            <li>Para la IA, instala <strong>Claude Code</strong> y entra con tu cuenta: @Film usa tu Claude y tu plan, sin claves ni cuotas aparte.</li>
            <li>Para cortar por el texto, en la Terminal: <code>brew install whisper-cpp</code>.</li>
          </ol>
        </div>
        <div className="landing-dock" aria-hidden="true">
          <div className="landing-dock-ventana">
            <span /><span /><span />
            <p>@Film</p>
          </div>
          <div className="landing-dock-barra">
            <div className="landing-dock-app landing-dock-gris" />
            <div className="landing-dock-app landing-dock-gris" />
            <img className="landing-dock-app" src="/marca/icono-film.png" alt="" />
            <div className="landing-dock-app landing-dock-gris" />
          </div>
        </div>
      </section>

      <section className="landing-promesa">
        <h2>Gratis y de código abierto. Tus vídeos no salen de tu Mac.</h2>
        <p>Todo se monta y se exporta en tu ordenador. La IA es la tuya: tu Claude, con tu plan.</p>
        <div className="landing-descargas landing-descargas-centro">
          <a className="landing-boton-azul" href={`${DESCARGA}/aify-film-mac-apple.dmg`}>Descargar para Mac con chip Apple</a>
          <a className="landing-boton-claro landing-boton-oscuro" href={`${DESCARGA}/aify-film-mac-intel.dmg`}>Mac con Intel</a>
        </div>
      </section>

      <footer className="landing-pie">
        @Film es de <a href="https://www.useaify.app">Aify</a>, el CRM para gestores de redes. Código abierto con licencia AGPL en <a href={REPO}>GitHub</a>.
      </footer>
    </div>
  )
}
