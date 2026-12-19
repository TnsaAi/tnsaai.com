'use client'

import { useState } from 'react'
import { Bar } from 'recharts'
import { BenchmarkBase } from '@/components/ui/BenchmarkChart'
import { ngen43BenchmarkGroups, ngen43BenchmarkModels } from '@/content/ngen43Benchmarks'

// Benchmark table and grouped chart for the selected category, in the platform.tnsaai.com UI language.

const HIDDEN_MODEL_INDEX = 1
// chartConfig keys for ngen43BenchmarkModels after the hidden model is removed; the first is the featured model.
const COMPETITOR_KEYS = ['kimi_k3', 'gpt56_sol', 'gpt56_terra', 'claude_fable_5', 'claude_opus_48', 'claude_opus_5', 'glm52', 'gemini37_flash']

export type PlatformBenchmarkGroup = {
  name: string
  rows: readonly (readonly [string, ...(number | null)[]])[]
}

export type PlatformBenchmarkSource = {
  model: string
  source: string
}

export type PlatformBenchmarkDataset = {
  models: readonly string[]
  keys: readonly string[]
  groups: readonly PlatformBenchmarkGroup[]
  outOfTierCount?: number
  outOfTierLabel?: string
  sources?: readonly PlatformBenchmarkSource[]
}

export function PlatformBenchmarks({
  primaryModel,
  primaryKey,
  dataset,
  chartColumns = 1,
}: {
  primaryModel: string
  primaryKey: string
  dataset?: PlatformBenchmarkDataset
  chartColumns?: 1 | 2
}) {
  const groups = dataset ? dataset.groups : ngen43BenchmarkGroups
  const [groupName, setGroupName] = useState<string>(groups[0].name)
  const group = groups.find((g) => g.name === groupName) ?? groups[0]
  const models = dataset
    ? [primaryModel, ...dataset.models]
    : [primaryModel, ...ngen43BenchmarkModels.slice(1)].filter((_, index) => index !== HIDDEN_MODEL_INDEX)
  const outOfTierCount = dataset?.outOfTierCount ?? 0
  const outOfTierStart = outOfTierCount > 0 ? models.length - outOfTierCount : models.length
  const outOfTierLabel = dataset?.outOfTierLabel ?? 'Not its tier'
  const rows = group.rows.map((row) => ({
    name: row[0],
    scores: dataset
      ? (row.slice(1) as (number | null)[])
      : (row.slice(1) as number[]).filter((_, index) => index !== HIDDEN_MODEL_INDEX),
  }))
  const seriesKeys = dataset ? [primaryKey, ...dataset.keys] : [primaryKey, ...COMPETITOR_KEYS]
  const chartRows = rows.filter((row) => row.scores.slice(1).some((score) => score !== null))
  const chartData = chartRows.map((row) =>
    Object.fromEntries([
      ['name', row.name],
      ...seriesKeys.map((key, index) => [key, row.scores[index] ?? undefined]),
    ])
  )

  return (
    <div className="space-y-6">
      <div role="tablist" aria-label="Benchmark category" className="inline-flex max-w-full flex-wrap gap-0.5 rounded-lg bg-p-muted p-0.5 text-sm">
        {groups.map((g) => (
          <button
            key={g.name}
            type="button"
            role="tab"
            aria-selected={g.name === group.name}
            onClick={() => setGroupName(g.name)}
            className={`rounded-md px-3 py-1 font-medium transition-colors ${g.name === group.name ? 'bg-p-bg text-p-fg shadow-sm' : 'text-p-muted-fg hover:text-p-fg'}`}
          >
            {g.name}
          </button>
        ))}
      </div>

      <div className="overflow-x-auto rounded-xl border border-p-border">
        <table className="w-full min-w-[960px] border-collapse text-left text-sm">
          <thead>
            {outOfTierCount > 0 ? (
              <>
                <tr className="border-b border-p-border">
                  <th rowSpan={2} className="sticky left-0 z-10 bg-p-bg px-4 py-3 align-bottom text-xs font-medium text-p-muted-fg">
                    Benchmark
                  </th>
                  {models.slice(0, outOfTierStart).map((model, index) => (
                    <th
                      key={model}
                      rowSpan={2}
                      className={`px-3 py-3 align-bottom text-center text-xs font-medium ${index === 0 ? 'bg-p-muted text-p-fg' : 'text-p-muted-fg'}`}
                    >
                      {model}
                    </th>
                  ))}
                  <th
                    colSpan={outOfTierCount}
                    className="border-b border-l border-p-border bg-p-muted/40 px-3 py-2 text-center text-[10px] font-medium uppercase tracking-[0.14em] text-p-muted-fg"
                  >
                    {outOfTierLabel}
                  </th>
                </tr>
                <tr className="border-b border-p-border">
                  {models.slice(outOfTierStart).map((model, index) => (
                    <th
                      key={model}
                      className={`bg-p-muted/20 px-3 py-2.5 text-center text-xs font-medium text-p-muted-fg ${index === 0 ? 'border-l border-p-border' : ''}`}
                    >
                      {model}
                    </th>
                  ))}
                </tr>
              </>
            ) : (
              <tr className="border-b border-p-border">
                <th className="sticky left-0 z-10 bg-p-bg px-4 py-3 text-xs font-medium text-p-muted-fg">Benchmark</th>
                {models.map((model, index) => (
                  <th key={model} className={`px-3 py-3 text-center text-xs font-medium ${index === 0 ? 'bg-p-muted text-p-fg' : 'text-p-muted-fg'}`}>
                    {model}
                  </th>
                ))}
              </tr>
            )}
          </thead>
          <tbody>
            {rows.map((row) => {
              const numericInTier = row.scores.slice(0, outOfTierStart).filter((s): s is number => s !== null)
              const best = numericInTier.length > 0 ? Math.max(...numericInTier) : Number.NEGATIVE_INFINITY
              return (
                <tr key={row.name} className="border-b border-p-border last:border-b-0">
                  <th className="sticky left-0 z-10 bg-p-bg px-4 py-3 font-medium text-p-fg">{row.name}</th>
                  {row.scores.map((score, index) => {
                    const isOutOfTier = index >= outOfTierStart
                    const isOutOfTierFirst = index === outOfTierStart
                    return (
                      <td
                        key={`${row.name}-${models[index]}`}
                        className={`px-3 py-3 text-center tabular-nums ${
                          index === 0
                            ? 'bg-p-muted font-medium text-p-fg'
                            : isOutOfTier
                              ? `bg-p-muted/15 text-p-muted-fg ${isOutOfTierFirst ? 'border-l border-p-border' : ''}`
                              : score !== null && score === best
                                ? 'text-p-fg'
                                : 'text-p-muted-fg'
                        }`}
                      >
                        {score !== null ? score.toFixed(1) : '—'}
                      </td>
                    )
                  })}
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {chartData.length > 0 ? (
        chartColumns === 2 && chartData.length > 3 ? (
          <div className="space-y-6">
            {[chartData.slice(0, Math.ceil(chartData.length / 2)), chartData.slice(Math.ceil(chartData.length / 2))].map(
              (chunk, chunkIndex) => (
                <BenchmarkBase
                  key={`${group.name}-${chunkIndex}`}
                  data={chunk}
                  title={`${group.name} benchmarks (${chunkIndex + 1}/2)`}
                  description={`${primaryModel} against leading models. Scores are percentages; higher is better.`}
                  yAxisLabel="Score (%)"
                  dottedKeys={outOfTierCount > 0 ? seriesKeys.slice(outOfTierStart) : undefined}
                >
                  {seriesKeys.map((key) => (
                    <Bar key={key} dataKey={key} fill={`var(--color-${key})`} />
                  ))}
                </BenchmarkBase>
              )
            )}
          </div>
        ) : (
          <BenchmarkBase
            data={chartData}
            title={`${group.name} benchmarks`}
            description={`${primaryModel} against leading models. Scores are percentages; higher is better.`}
            yAxisLabel="Score (%)"
            dottedKeys={outOfTierCount > 0 ? seriesKeys.slice(outOfTierStart) : undefined}
          >
            {seriesKeys.map((key) => (
              <Bar key={key} dataKey={key} fill={`var(--color-${key})`} />
            ))}
          </BenchmarkBase>
        )
      ) : null}

      {dataset?.sources && dataset.sources.length > 0 ? (
        <div className="rounded-xl border border-p-border bg-p-muted/20 p-5">
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-p-muted-fg">Benchmark sources</p>
          <ul className="mt-3 space-y-1.5 text-xs leading-5 text-p-muted-fg">
            {dataset.sources.map((item) => (
              <li key={item.model}>
                <span className="font-medium text-p-fg">{item.model}:</span> {item.source}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  )
}
