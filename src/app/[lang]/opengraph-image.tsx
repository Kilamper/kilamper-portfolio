import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

export const alt = 'Kilian Armas Pérez | Computer Engineer & Full Stack Developer'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), 'public/img/logo-k.png'))
  const logoSrc = `data:image/png;base64,${logo.toString('base64')}`

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '80px',
          background: '#030712',
          backgroundImage: 'radial-gradient(circle at 85% 0%, rgba(109,40,217,0.45), transparent 55%)',
          color: '#f3f4f6',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ fontSize: 28, color: '#a78bfa', letterSpacing: 4 }}>PORTFOLIO</div>
          <div style={{ fontSize: 88, fontWeight: 700, lineHeight: 1 }}>Kilian</div>
          <div style={{ fontSize: 88, fontWeight: 700, lineHeight: 1, color: '#a78bfa' }}>Armas Pérez</div>
          <div style={{ fontSize: 34, color: '#94a3b8', marginTop: 16 }}>
            Computer Engineer & Full Stack Developer
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} width={280} height={280} alt="" />
      </div>
    ),
    size
  )
}
