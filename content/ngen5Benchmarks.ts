import type { PlatformBenchmarkDataset } from '@/components/ui/PlatformBenchmarks'

export const ngen5IraPreviewBenchmarks: PlatformBenchmarkDataset = {
  models: [
    'GPT-6.2 Sol',
    'Claude Opus 5.5',
    'Claude Sonnet 5.5',
    'Claude Opus 5',
    'GPT-6.1 Sol',
    'Claude Fable 5.2',
    'GPT-6.3 Astra',
  ],
  keys: [
    'gpt62_sol',
    'claude_opus_55',
    'claude_sonnet_55',
    'claude_opus_5',
    'gpt61_sol',
    'claude_fable_52',
    'gpt63_astra',
  ],
  outOfTierCount: 2,
  outOfTierLabel: 'Not its tier',
  groups: [
    {
      name: 'Coding',
      rows: [
        ['DeepSWE v1.1', 68.3, 68.8, 74.2, 71.0, 68.8, 75.2, 74.3, null],
        ['Terminal-Bench 4.1', 54.8, 61.5, 66.4, 70.6, 65.8, 60.9, 65.8, 68.2],
        ['FrontierCode-AA 2.0', 52.4, 44.4, 54.6, 46.2, 47.3, 39.6, 49.1, 48.4],
        ['NL2Repo', 57.1, null, 61.7, null, 71.5, 47.1, null, null],
      ],
    },
    {
      name: 'Agents & Work',
      rows: [
        ['APEX Agents v1.1', 65.2, 66.6, 73.5, 75.5, 65.8, 60.0, 80.1, 79.9],
        ['AutomationBench-AA', 64.0, 71.0, 40.0, 44.7, 26.9, 64.9, 51.4, 76.2],
        ['Work360', 47.4, null, null, null, null, null, null, null],
      ],
    },
    {
      name: 'Reasoning & Multimodal',
      rows: [
        ['GPQA Diamond', 96.0, 96.0, 95.9, 95.6, 95.2, 95.4, 96.0, 96.6],
        ['HealthBench Professional', 60.0, 65.9, 60.6, 69.2, 59.8, 64.2, 68.1, 65.3],
        ['Chartography', 30.7, 87.7, 89.0, 61.6, 64.4, 79.4, 73.4, 92.3],
        ['VideoIndex', 58.5, null, null, null, null, null, null, null],
      ],
    },
  ],
  sources: [
    { model: 'NGen-5 Ira Preview', source: 'TNSA internal evaluations (NGen-5 Ira Preview release).' },
    { model: 'GPT-6.2 Sol', source: 'OpenAI, Artificial Analysis (artificialanalysis.ai), Terminal-Bench (tbench.ai), Mercor / BenchLM (mercor.com, benchlm.ai), Surge AI (surgehq.ai), Traictory (traictory.com), Zapier (zapier.com), and BenchGap (benchgap.net).' },
    { model: 'Claude Opus 5.5', source: 'Anthropic System Card (anthropic.com, claude.com), Terminal-Bench (tbench.ai), NL2Repo (github.com), LiteLLM (litellm.ai), Traictory (traictory.com), Zapier (zapier.com), and Codersera (codersera.com).' },
    { model: 'Claude Sonnet 5.5', source: 'Anthropic System Card (anthropic.com, claude.com), DataCamp (datacamp.com), Nexos AI (nexos.ai), Traictory (traictory.com), and Zapier (zapier.com).' },
    { model: 'Claude Opus 5', source: 'Anthropic, Terminal-Bench (tbench.ai), Cognition (cognition.com), BenchLM (benchlm.ai), and AI Release Tracker (aireleasetracker.com).' },
    { model: 'GPT-6.1 Sol', source: 'OpenAI DevDay release (openai.com), LLM-Stats (llm-stats.com), NL2Repo (github.com), Surge AI (surgehq.ai), OpenRouter (openrouter.ai), Cognition (cognition.com), BenchLM (benchlm.ai), and Epoch AI (epoch.ai).' },
    { model: 'Claude Fable 5.2 (Not its tier)', source: 'Anthropic (claude.com), Artificial Analysis (artificialanalysis.ai), Terminal-Bench (tbench.ai), Mercor (mercor.com), Traictory (traictory.com), and Zapier (zapier.com).' },
    { model: 'GPT-6.3 Astra (Not its tier)', source: 'OpenAI (openai.com), Terminal-Bench (tbench.ai), Mercor (mercor.com), LLMLeaderboard (llmleaderboard.com), and BenchLM (benchlm.ai).' },
  ],
}
