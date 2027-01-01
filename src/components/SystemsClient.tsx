'use client';

import React, { useState } from 'react';
import { OPS_PIPELINE_STAGES, STACK_DOMAINS } from '@/data/portfolio';
import { useWorkspace } from './WorkspaceProvider';
import { Pane } from './Pane';

export function SystemsClient() {
  const { locale } = useWorkspace();
  const [activeStage, setActiveStage] = useState(OPS_PIPELINE_STAGES[0].id);
  const stage =
    OPS_PIPELINE_STAGES.find((s) => s.id === activeStage) ?? OPS_PIPELINE_STAGES[0];

  return (
    <div className="space-y-6">
      {/* Interactive Ops Pipeline */}
      <Pane id="systems-pipeline" title="pipeline.yml" meta="Debian · Ubuntu · Docker" accent>
        <div className="mb-6">
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-ink">
            {locale === 'fa' ? 'سیستم، زیرساخت و استک فنی' : 'Systems & Stack'}
          </h1>
          <p className="text-sm sm:text-base text-ink-secondary mt-2 max-w-[62ch]">
            {locale === 'fa'
              ? 'جریان استاندارد من برای تبدیل یک سرور خام لینوکس به محیط پروداکشن امن و تکرارپذیر.'
              : 'My repeatable workflow for turning a raw Linux host into a hardened, maintainable production node.'}
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5" role="tablist">
          {OPS_PIPELINE_STAGES.map((s) => {
            const active = s.id === activeStage;
            return (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveStage(s.id)}
                className={`p-4 text-start border transition-colors cursor-pointer ${
                  active
                    ? 'bg-void border-brand text-ink'
                    : 'bg-panel-raised/60 border-hairline text-ink-secondary hover:border-hairline-strong hover:text-ink'
                }`}
              >
                <div className="font-display text-base font-semibold">{s.title[locale]}</div>
                <div className="font-mono text-xs text-dim mt-1.5 truncate ltr-token">
                  {s.tools[0]}
                </div>
              </button>
            );
          })}
        </div>

        <div className="border border-hairline bg-void p-5 sm:p-6 space-y-3">
          <div className="font-mono text-xs text-signal ltr-token">
            $ {stage.cmd}
          </div>
          <h2 className="font-display text-xl font-bold text-ink">
            {stage.title[locale]}
          </h2>
          <p className="text-sm text-ink-secondary leading-relaxed max-w-[64ch]">
            {stage.summary[locale]}
          </p>
          <div className="pt-2 font-mono text-xs text-dim ltr-token">
            {stage.tools.join('  ·  ')}
          </div>
        </div>
      </Pane>

      {/* Stack Matrix */}
      <Pane id="systems-stack" title="ls -1 /opt/stack" meta="4 domains">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {STACK_DOMAINS.map((domain) => (
            <div key={domain.id} className="space-y-3">
              <div className="border-b border-hairline pb-2.5">
                <h2 className="font-display text-xl font-bold text-ink">
                  {domain.title[locale]}
                </h2>
                <p className="text-xs text-dim mt-1">{domain.subtitle[locale]}</p>
              </div>
              <ul className="divide-y divide-hairline">
                {domain.items.map((item) => (
                  <li
                    key={item.name}
                    className="py-2.5 flex items-baseline justify-between gap-4"
                  >
                    <span className="font-mono text-sm text-ink ltr-token">
                      {item.name}
                    </span>
                    <span className="text-xs text-dim text-end">
                      {item.note[locale]}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Pane>
    </div>
  );
}
