import { ImageResponse } from 'next/og';

export const dynamic = 'force-static';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          background: '#161e20',
          color: '#e6eaeb',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px',
          border: '12px solid #232f32',
          position: 'relative',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '24px',
          }}
        >
          <div
            style={{
              width: '88px',
              height: '88px',
              background: '#c89068',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#141a1c',
              fontSize: '42px',
              fontWeight: 800,
              fontFamily: 'monospace',
            }}
          >
            M&gt;_
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: '28px', color: '#dfa982', fontFamily: 'monospace' }}>
              mahdi@ops:~$
            </div>
            <div style={{ fontSize: '22px', color: '#94a1a4', fontFamily: 'monospace' }}>
              github.com/mhdio64
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div style={{ fontSize: '68px', fontWeight: 700, letterSpacing: '-0.03em' }}>
            Mahdi Mohammadi
          </div>
          <div style={{ fontSize: '32px', color: '#bcc4c6' }}>
            Linux SysAdmin &amp; AI Engineer
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            borderTop: '2px solid #344346',
            paddingTop: '24px',
            fontSize: '22px',
            color: '#94a1a4',
            fontFamily: 'monospace',
          }}
        >
          <span>Systems that scale, simply.</span>
          <span style={{ color: '#dfa982' }}>Ansible · Docker · Rust · BiDi</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
