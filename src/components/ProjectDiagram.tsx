import React from 'react';
import type { FlagshipProject } from '@/lib/types';

interface Props {
  type: FlagshipProject['diagramType'];
  compact?: boolean;
}

export function ProjectDiagram({ type, compact = false }: Props) {
  const frameClass = `w-full h-auto block bg-[#0c0c10] border border-hairline ${
    compact ? 'max-h-[168px]' : ''
  }`;

  if (type === 'zeno') {
    return (
      <svg
        viewBox="0 0 640 280"
        className={frameClass}
        role="img"
        aria-label="zeno non-modal Rust terminal editor diagram"
      >
        <defs>
          <pattern id="zg" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#1b1b24" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="640" height="280" fill="#0c0c10" />
        <rect width="640" height="280" fill="url(#zg)" opacity="0.6" />
        {/* Window bar */}
        <rect x="28" y="24" width="584" height="232" fill="#111116" stroke="#2c2c38" />
        <rect x="28" y="24" width="584" height="28" fill="#17171e" />
        <rect x="40" y="34" width="8" height="8" fill="#d00202" />
        <text x="58" y="42" fill="#e8e8ee" fontSize="11" fontFamily="monospace">zeno  /var/log/nginx/access.log  [mmap: 1.4 GB]</text>
        <text x="518" y="42" fill="#3ddc84" fontSize="11" fontFamily="monospace">frame: 14ms</text>
        {/* Line numbers + buffer */}
        <rect x="28" y="52" width="44" height="176" fill="#0e0e13" />
        {[1, 2, 3, 4, 5, 6, 7].map((n, i) => (
          <text key={n} x="58" y={78 + i * 22} textAnchor="end" fill="#5e6270" fontSize="11" fontFamily="monospace">{n}</text>
        ))}
        <text x="86" y="78" fill="#ff5a5a" fontSize="12" fontFamily="monospace">fn</text>
        <text x="108" y="78" fill="#ededf2" fontSize="12" fontFamily="monospace">atomic_save(path: &amp;Path) -&gt; io::Result&lt;()&gt; {'{'}</text>
        <text x="102" y="100" fill="#9296a4" fontSize="12" fontFamily="monospace">// identity-checked write, zero partial state</text>
        <text x="102" y="122" fill="#c4c6d0" fontSize="12" fontFamily="monospace">let tmp = sibling_temp(path)?;</text>
        <text x="102" y="144" fill="#c4c6d0" fontSize="12" fontFamily="monospace">preserve_posix_mode(path, &amp;tmp)?;</text>
        <rect x="74" y="152" width="536" height="22" fill="#d00202" opacity="0.14" />
        <rect x="74" y="152" width="3" height="22" fill="#ff4747" />
        <text x="102" y="166" fill="#ededf2" fontSize="12" fontFamily="monospace">verify_inode(path)?; std::fs::rename(tmp, path)?;</text>
        <text x="102" y="188" fill="#3ddc84" fontSize="12" fontFamily="monospace">// Persian/RTL: ویرایش سریع بدون تاخیر</text>
        <text x="86" y="210" fill="#ededf2" fontSize="12" fontFamily="monospace">{'}'}</text>
        {/* Status bar */}
        <rect x="28" y="228" width="584" height="28" fill="#17171e" />
        <rect x="28" y="228" width="110" height="28" fill="#d00202" />
        <text x="83" y="246" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="700" fontFamily="monospace">NON-MODAL</text>
        <text x="152" y="246" fill="#c4c6d0" fontSize="11" fontFamily="monospace">UTF-8 · LF · syntect worker</text>
        <text x="596" y="246" textAnchor="end" fill="#9296a4" fontSize="11" fontFamily="monospace">Ctrl+S save  Ctrl+F find</text>
      </svg>
    );
  }

  if (type === 'marko') {
    return (
      <svg
        viewBox="0 0 640 280"
        className={frameClass}
        role="img"
        aria-label="Marko unified Live Preview and BiDi Markdown diagram"
      >
        <rect width="640" height="280" fill="#0c0c10" />
        <rect x="32" y="22" width="576" height="236" fill="#111116" stroke="#2c2c38" />
        {/* Unified compact header */}
        <rect x="32" y="22" width="576" height="32" fill="#17171e" />
        <rect x="44" y="33" width="94" height="21" fill="#111116" stroke="#d00202" strokeOpacity="0.8" />
        <text x="91" y="47" textAnchor="middle" fill="#ededf2" fontSize="10" fontFamily="monospace">README.fa.md</text>
        <text x="168" y="43" fill="#9296a4" fontSize="10" fontFamily="monospace">notes.md</text>
        <text x="594" y="42" textAnchor="end" fill="#3ddc84" fontSize="10" fontFamily="monospace">Tauri v2 · Auto-BiDi</text>
        {/* Reading column */}
        <rect x="112" y="68" width="416" height="174" fill="#0d0d11" stroke="#242430" />
        {/* RTL block */}
        <rect x="134" y="88" width="372" height="44" fill="#14141b" stroke="#262632" />
        <rect x="503" y="88" width="3" height="44" fill="#d00202" />
        <text x="490" y="106" textAnchor="end" fill="#ff5a5a" fontSize="10" fontFamily="monospace">dir=&quot;rtl&quot;  (auto)</text>
        <text x="490" y="123" textAnchor="end" fill="#ededf2" fontSize="12" fontFamily="sans-serif">مستندسازی دوزبانه بدون پرش مکان‌نما و به هم ریختگی علائم</text>
        {/* LTR code block */}
        <rect x="134" y="144" width="372" height="48" fill="#14141b" stroke="#262632" />
        <rect x="134" y="144" width="3" height="48" fill="#3ddc84" />
        <text x="148" y="162" fill="#3ddc84" fontSize="10" fontFamily="monospace">dir=&quot;ltr&quot;  (isolated)</text>
        <text x="148" y="180" fill="#c4c6d0" fontSize="11" fontFamily="monospace">npm run tauri build  # atomic flush-on-close</text>
        {/* Floating island toolbar */}
        <rect x="200" y="204" width="240" height="26" rx="2" fill="#17171e" stroke="#373744" />
        <text x="320" y="221" textAnchor="middle" fill="#ededf2" fontSize="11" fontFamily="monospace">B   I   H1   &lt;/&gt;   BiDi   Save</text>
      </svg>
    );
  }

  if (type === 'bootstrap') {
    return (
      <svg
        viewBox="0 0 640 280"
        className={frameClass}
        role="img"
        aria-label="ubuntu-debian-bootstrap two-phase Ansible hardening flow"
      >
        <rect width="640" height="280" fill="#0c0c10" />
        {/* Phase nodes */}
        {[
          { x: 30, title: 'FRESH HOST', sub: 'Debian 11/12\nUbuntu LTS', color: '#373744' },
          { x: 182, title: 'BOOTSTRAP', sub: 'Phase 1\nSSH Handshake', color: '#d00202' },
          { x: 334, title: 'HARDEN', sub: 'nftables\nFail2ban · sysctl', color: '#ff4747' },
          { x: 486, title: 'VERIFIED', sub: 'Lynis 87+\nAuto-Rollback', color: '#3ddc84' },
        ].map((node, i) => (
          <g key={node.title}>
            <rect x={node.x} y="66" width="124" height="96" fill="#111116" stroke={node.color} strokeWidth="1.5" />
            <rect x={node.x} y="66" width="124" height="26" fill="#17171e" />
            <text x={node.x + 62} y="83" textAnchor="middle" fill="#ededf2" fontSize="10" fontWeight="700" fontFamily="monospace">{node.title}</text>
            {node.sub.split('\n').map((line, li) => (
              <text key={line} x={node.x + 62} y={118 + li * 18} textAnchor="middle" fill="#c4c6d0" fontSize="11" fontFamily="monospace">{line}</text>
            ))}
            {i < 3 ? (
              <g>
                <line x1={node.x + 124} y1="114" x2={node.x + 152} y2="114" stroke="#ff4747" strokeWidth="1.5" />
                <polygon points={`${node.x + 152},114 ${node.x + 145},109 ${node.x + 145},119`} fill="#ff4747" />
              </g>
            ) : null}
          </g>
        ))}
        {/* Rollback rail */}
        <path d="M 396 162 L 396 208 L 244 208 L 244 162" fill="none" stroke="#f5b942" strokeWidth="1.5" strokeDasharray="5 4" />
        <polygon points="244,162 239,170 249,170" fill="#f5b942" />
        <rect x="260" y="196" width="120" height="24" fill="#111116" stroke="#f5b942" />
        <text x="320" y="212" textAnchor="middle" fill="#f5b942" fontSize="10" fontFamily="monospace">anti-lockout rollback</text>
        <text x="320" y="248" textAnchor="middle" fill="#9296a4" fontSize="11" fontFamily="monospace">ADR-0011: native nftables supersedes UFW</text>
        <text x="320" y="42" textAnchor="middle" fill="#ededf2" fontSize="12" fontWeight="700" fontFamily="monospace">ansible-playbook bootstrap.yml  →  site.yml</text>
      </svg>
    );
  }

  if (type === 'socialize') {
    return (
      <svg
        viewBox="0 0 640 280"
        className={frameClass}
        role="img"
        aria-label="Socialize zero-knowledge vault and isolated sessions diagram"
      >
        <rect width="640" height="280" fill="#0c0c10" />
        {/* Vault box */}
        <rect x="34" y="48" width="174" height="184" fill="#111116" stroke="#d00202" strokeWidth="1.5" />
        <rect x="34" y="48" width="174" height="30" fill="#d00202" />
        <text x="121" y="67" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="700" fontFamily="monospace">STRICT LOCK VAULT</text>
        <text x="121" y="108" textAnchor="middle" fill="#ededf2" fontSize="11" fontFamily="monospace">Master Password</text>
        <text x="121" y="130" textAnchor="middle" fill="#9296a4" fontSize="10" fontFamily="monospace">Zero-knowledge key</text>
        <line x1="56" y1="150" x2="186" y2="150" stroke="#262632" />
        <text x="121" y="176" textAnchor="middle" fill="#3ddc84" fontSize="10" fontFamily="monospace">Encrypted Archive</text>
        <text x="121" y="196" textAnchor="middle" fill="#9296a4" fontSize="10" fontFamily="monospace">private tmpfs</text>
        <text x="121" y="216" textAnchor="middle" fill="#f5b942" fontSize="10" fontFamily="monospace">wipe RAM on sleep</text>
        {/* Arrows */}
        <line x1="208" y1="140" x2="254" y2="140" stroke="#ff4747" strokeWidth="1.5" />
        <polygon points="254,140 246,135 246,145" fill="#ff4747" />
        {/* 8 isolated partitions grid */}
        <rect x="256" y="34" width="350" height="212" fill="#111116" stroke="#2c2c38" />
        <text x="431" y="56" textAnchor="middle" fill="#c4c6d0" fontSize="10" fontFamily="monospace">ISOLATED WebContentsView PARTITIONS</text>
        {['Telegram', 'WhatsApp', 'Instagram', 'X', 'Reddit', 'Facebook', 'Bale', 'Eitaa'].map((app, i) => {
          const col = i % 4;
          const row = Math.floor(i / 4);
          const x = 274 + col * 80;
          const y = 76 + row * 72;
          return (
            <g key={app}>
              <rect x={x} y={y} width="72" height="56" fill="#0d0d11" stroke="#373744" />
              <rect x={x} y={y} width="72" height="4" fill={i % 2 === 0 ? '#d00202' : '#4a4e5e'} />
              <text x={x + 36} y={y + 34} textAnchor="middle" fill="#ededf2" fontSize="10" fontFamily="monospace">{app}</text>
            </g>
          );
        })}
        <text x="431" y="232" textAnchor="middle" fill="#9296a4" fontSize="10" fontFamily="monospace">Official web clients · No cross-session cookie leaks</text>
      </svg>
    );
  }

  if (type === 'antigravity') {
    return (
      <svg
        viewBox="0 0 640 280"
        className={frameClass}
        role="img"
        aria-label="Antigravity Manager dual-lane Linux installer and rollback diagram"
      >
        <rect width="640" height="280" fill="#0c0c10" />
        <rect x="36" y="32" width="568" height="216" fill="#111116" stroke="#2c2c38" />
        <rect x="36" y="32" width="568" height="30" fill="#17171e" />
        <text x="54" y="51" fill="#ededf2" fontSize="11" fontFamily="monospace">antigravity-manager  ·  Linux C++ GUI (FA / EN)</text>
        {/* Two independent lanes */}
        {[
          { y: 82, name: 'Antigravity App', status: 'UP TO DATE', color: '#3ddc84' },
          { y: 158, name: 'Antigravity IDE', status: 'ROLLBACK READY', color: '#f5b942' },
        ].map((lane) => (
          <g key={lane.name}>
            <rect x="62" y={lane.y} width="516" height="58" fill="#0d0d11" stroke="#30303c" />
            <text x="82" y={lane.y + 26} fill="#ededf2" fontSize="13" fontWeight="700" fontFamily="monospace">{lane.name}</text>
            <text x="82" y={lane.y + 44} fill="#9296a4" fontSize="10" fontFamily="monospace">official tarball  →  wait for exit  →  atomic swap</text>
            <rect x="430" y={lane.y + 16} width="128" height="26" fill="#17171e" stroke={lane.color} />
            <text x="494" y={lane.y + 33} textAnchor="middle" fill={lane.color} fontSize="10" fontFamily="monospace">{lane.status}</text>
          </g>
        ))}
        <text x="320" y="232" textAnchor="middle" fill="#ff5a5a" fontSize="10" fontFamily="monospace">Preserves user projects/config · Optional RTL patch (Node.js 22+)</text>
      </svg>
    );
  }

  if (type === 'zap') {
    return (
      <svg
        viewBox="0 0 640 280"
        className={frameClass}
        role="img"
        aria-label="Zap zero-signup ephemeral messenger and video call diagram"
      >
        <rect width="640" height="280" fill="#0c0c10" />
        {/* Window container */}
        <rect x="28" y="26" width="584" height="228" fill="#111116" stroke="#2c2c38" />
        <rect x="28" y="26" width="584" height="30" fill="#17171e" />
        <rect x="40" y="37" width="8" height="8" fill="#d00202" />
        <text x="56" y="45" fill="#ededf2" fontSize="11" fontWeight="700" fontFamily="monospace">Zap  ·  No-Signup Ephemeral Messenger (PWA)</text>
        <text x="598" y="45" textAnchor="end" fill="#3ddc84" fontSize="10" fontFamily="monospace">TTL 00:59:29</text>
        {/* 3 Stage cards */}
        {[
          { x: 50, title: 'ROOM ENTRY', sub: 'No account needed\nStandard / Disposable', badge: 'zap.com/team-sync', color: '#373744' },
          { x: 236, title: 'EPHEMERAL CHAT', sub: 'Voice · Files · Text\nAuto-destruct timer', badge: 'instant full wipe', color: '#d00202' },
          { x: 422, title: 'VIDEO CALL', sub: 'Meet-style pre-join\nCam & mic controls', badge: 'WebRTC room', color: '#3ddc84' },
        ].map((box, i) => (
          <g key={box.title}>
            <rect x={box.x} y="82" width="166" height="114" fill="#0d0d11" stroke={box.color} strokeWidth="1.5" />
            <rect x={box.x} y="82" width="166" height="26" fill={i === 1 ? '#d00202' : '#17171e'} />
            <text x={box.x + 83} y="99" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="700" fontFamily="monospace">{box.title}</text>
            {box.sub.split('\n').map((line, li) => (
              <text key={line} x={box.x + 83} y={132 + li * 19} textAnchor="middle" fill="#c4c6d0" fontSize="10.5" fontFamily="monospace">{line}</text>
            ))}
            <text x={box.x + 83} y="182" textAnchor="middle" fill="#ff5a5a" fontSize="9.5" fontFamily="monospace">{box.badge}</text>
            {i < 2 ? (
              <g>
                <line x1={box.x + 166} y1="139" x2={box.x + 186} y2="139" stroke="#ff4747" strokeWidth="1.5" />
                <polygon points={`${box.x + 186},139 ${box.x + 179},134 ${box.x + 179},144`} fill="#ff4747" />
              </g>
            ) : null}
          </g>
        ))}
        {/* Admin security bar */}
        <rect x="50" y="210" width="538" height="28" fill="#17171e" stroke="#2c2c38" />
        <text x="319" y="228" textAnchor="middle" fill="#c4c6d0" fontSize="10.5" fontFamily="monospace">Admin Panel: 2FA Enabled  ·  Executable Blocking  ·  Chunked Upload up to 1 GB</text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 640 280"
      className={frameClass}
      role="img"
      aria-label="BigBlueButton Downloader conversion pipeline diagram"
    >
      <rect width="640" height="280" fill="#0c0c10" />
      {[
        { x: 34, label: 'BBB REPLAY', sub: 'webcams · deskshare\nslides · chat' },
        { x: 242, label: 'FFMPEG CORE', sub: 'Electron worker\nstream muxing' },
        { x: 450, label: 'OFFLINE ARCHIVE', sub: 'HD MP4 video\nPDF + chat log' },
      ].map((b, i) => (
        <g key={b.label}>
          <rect x={b.x} y="74" width="156" height="128" fill="#111116" stroke={i === 1 ? '#d00202' : '#373744'} strokeWidth="1.5" />
          <rect x={b.x} y="74" width="156" height="28" fill={i === 1 ? '#d00202' : '#17171e'} />
          <text x={b.x + 78} y="92" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="700" fontFamily="monospace">{b.label}</text>
          {b.sub.split('\n').map((line, li) => (
            <text key={line} x={b.x + 78} y={136 + li * 20} textAnchor="middle" fill="#c4c6d0" fontSize="11" fontFamily="monospace">{line}</text>
          ))}
          {i < 2 ? (
            <g>
              <line x1={b.x + 156} y1="138" x2={b.x + 208} y2="138" stroke="#ff4747" strokeWidth="1.5" />
              <polygon points={`${b.x + 208},138 ${b.x + 200},133 ${b.x + 200},143`} fill="#ff4747" />
            </g>
          ) : null}
        </g>
      ))}
    </svg>
  );
}
