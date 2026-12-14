import type { PlatformBenchmarkDataset } from '@/components/ui/PlatformBenchmarks'

export const ngen47KanaBenchmarks: PlatformBenchmarkDataset = {
  models: [
    'Claude Haiku 5.5',
    'GPT-6 Luna',
    'Gemini 4 Hydrogen',
    'Claude Haiku 4.5',
    'GPT-5.4 nano',
    'Gemini 3.1 Flash-Lite',
    'Claude Sonnet 5.5',
    'GPT-6.1 Terra',
  ],
  keys: [
    'claude_haiku_55',
    'gpt6_luna',
    'gemini4_hydrogen',
    'claude_haiku_45',
    'gpt54_nano',
    'gemini31_flash_lite',
    'claude_sonnet_55',
    'gpt_61_terra',
  ],
  outOfTierCount: 2,
  outOfTierLabel: 'Not its tier',
  groups: [
    {
      name: 'Coding & Terminal',
      rows: [
        ['Terminal-Bench 2.1', 71.7, null, null, null, 41.2, 41.6, 31.0, 63.6, null],
        ['Terminal-Bench 4.1', 12.7, 39.2, 17.3, 57.0, 0.0, null, null, 70.6, 50.3],
        ['SWE-bench Pro', 70.9, 64.8, 62.7, null, null, 52.4, 38.3, 81.3, 62.5],
        ['DeepSWE', 22.2, null, 66.6, null, null, null, null, 71.0, null],
      ],
    },
    {
      name: 'Agents & Work',
      rows: [
        ['AutomationBench', 59.7, 33.7, 20.7, 76.1, 0.5, null, null, 44.7, 60.2],
        ['APEX-Agents v1.1', 21.7, 56.1, 44.3, 78.0, null, null, null, 75.5, 68.3],
        ['GDPval', 74.6, null, null, null, null, null, null, null, 48.8],
      ],
    },
    {
      name: 'Knowledge & Reasoning',
      rows: [
        ['GPQA Diamond', 93.4, 89.6, 90.9, 96.8, 71.2, 82.8, 81.8, 95.6, 94.3],
        ['AIME 2026', 99.4, 98.9, 82.1, null, null, null, null, null, 100.0],
        ['HLE w/ search', 46.4, 57.4, 38.5, 58.8, null, 15.9, 8.6, 64.5, 47.3],
        ['LiveCodeBench v6', 83.8, 77.9, 81.0, null, null, null, null, null, null],
        ['SciCode', 44.5, 48.7, 54.6, 56.6, 42.2, 47.2, 43.4, 61.0, 55.1],
        ['AA-LCR', 82.7, 77.3, 83.3, null, 74.3, 76.7, 74.3, 82.7, 82.7],
      ],
    },
  ],
  sources: [
    { model: 'NGen-4.7 Kana', source: 'TNSA internal evaluations in thinking mode (preserve_thinking=true).' },
    { model: 'Claude Haiku 5.5', source: 'Anthropic System Card (anthropic.com, claude.com), Apidog (apidog.com), Respan (respan.ai), OpenRouter (openrouter.ai), and Zapier (zapier.com).' },
    { model: 'GPT-6 Luna', source: 'OpenAI (openai.com), Nexos AI (nexos.ai), BenchLM (benchlm.ai), OpenRouter (openrouter.ai), LLMBenchmarks (llmbenchmarks.io), and UseRightAI (userightai.com).' },
    { model: 'Gemini 4 Hydrogen', source: 'Google DeepMind (deepmind.google, blog.google), Terminal-Bench (tbench.ai), BenchLM (benchlm.ai), Inferbase (inferbase.ai), OpenRouter (openrouter.ai), and LLMModels (llmmodels.org).' },
    { model: 'Claude Haiku 4.5', source: 'Anthropic release report (anthropic.com), OpenRouter (openrouter.ai), BenchmarkHeaven (benchmarkheaven.com), Zapier (zapier.com), LiteLLM (litellm.ai), and BenchLM (benchlm.ai).' },
    { model: 'GPT-5.4 nano', source: 'OpenAI model release (openai.com), Gradually AI (gradually.ai), BenchmarkHeaven (benchmarkheaven.com), Vals AI / BenchLM (benchlm.ai), and OpenRouter (openrouter.ai).' },
    { model: 'Gemini 3.1 Flash-Lite', source: 'Google DeepMind model card, Epoch AI, QAI (qai.io), Impossibl (impossibl.com), and LayerLens (layerlens.ai).' },
    { model: 'Claude Sonnet 5.5 (Not its tier)', source: 'Anthropic System Card (anthropic.com, claude.com), DataCamp (datacamp.com), Nexos AI (nexos.ai), DataLearner (datalearner.com), LLMBenchmarks (llmbenchmarks.io), and Zapier (zapier.com).' },
    { model: 'GPT-6.1 Terra (Not its tier)', source: 'OpenAI (openai.com), Artificial Analysis (artificialanalysis.ai), BenchLM (benchlm.ai), DataCamp (datacamp.com), OrcaRouter (orcarouter.ai), and AskClash (askclash.ai).' },
  ],
}

export const ngen47AnuBenchmarks: PlatformBenchmarkDataset = {
  models: [
    'Claude Haiku 5.5',
    'GPT-6 Luna',
    'Gemini 4 Hydrogen',
    'Claude Haiku 4.5',
    'GPT-5.4 nano',
    'Gemini 3.1 Flash-Lite',
    'Claude Sonnet 5.5',
    'GPT-6.1 Terra',
  ],
  keys: [
    'claude_haiku_55',
    'gpt6_luna',
    'gemini4_hydrogen',
    'claude_haiku_45',
    'gpt54_nano',
    'gemini31_flash_lite',
    'claude_sonnet_55',
    'gpt_61_terra',
  ],
  outOfTierCount: 2,
  outOfTierLabel: 'Not its tier',
  groups: [
    {
      name: 'Coding & Terminal',
      rows: [
        ['Terminal-Bench 2.1', 74.2, null, null, null, 41.2, 41.6, 31.0, 63.6, null],
        ['Terminal-Bench 4.1', 13.3, 39.2, 17.3, 57.0, 0.0, null, null, 70.6, 50.3],
        ['SWE-bench Pro', 73.4, 64.8, 62.7, null, null, 52.4, 38.3, 81.3, 62.5],
        ['DeepSWE', 23.1, null, 66.6, null, null, null, null, 71.0, null],
      ],
    },
    {
      name: 'Agents & Work',
      rows: [
        ['AutomationBench', 61.8, 33.7, 20.7, 76.1, 0.5, null, null, 44.7, 60.2],
        ['APEX-Agents v1.1', 22.6, 56.1, 44.3, 78.0, null, null, null, 75.5, 68.3],
        ['GDPval', 77.2, null, null, null, null, null, null, null, 48.8],
      ],
    },
    {
      name: 'Knowledge & Reasoning',
      rows: [
        ['GPQA Diamond', 96.2, 89.6, 90.9, 96.8, 71.2, 82.8, 81.8, 95.6, 94.3],
        ['AIME 2026', 100.0, 98.9, 82.1, null, null, null, null, null, 100.0],
        ['HLE w/ search', 48.3, 57.4, 38.5, 58.8, null, 15.9, 8.6, 64.5, 47.3],
        ['LiveCodeBench v6', 86.7, 77.9, 81.0, null, null, null, null, null, null],
        ['SciCode', 46.3, 48.7, 54.6, 56.6, 42.2, 47.2, 43.4, 61.0, 55.1],
        ['AA-LCR', 85.6, 77.3, 83.3, null, 74.3, 76.7, 74.3, 82.7, 82.7],
      ],
    },
  ],
  sources: [
    { model: 'NGen-4.7 Anu', source: 'TNSA internal evaluations in thinking mode (preserve_thinking=true).' },
    { model: 'Claude Haiku 5.5', source: 'Anthropic System Card (anthropic.com, claude.com), Apidog (apidog.com), Respan (respan.ai), OpenRouter (openrouter.ai), and Zapier (zapier.com).' },
    { model: 'GPT-6 Luna', source: 'OpenAI (openai.com), Nexos AI (nexos.ai), BenchLM (benchlm.ai), OpenRouter (openrouter.ai), LLMBenchmarks (llmbenchmarks.io), and UseRightAI (userightai.com).' },
    { model: 'Gemini 4 Hydrogen', source: 'Google DeepMind (deepmind.google, blog.google), Terminal-Bench (tbench.ai), BenchLM (benchlm.ai), Inferbase (inferbase.ai), OpenRouter (openrouter.ai), and LLMModels (llmmodels.org).' },
    { model: 'Claude Haiku 4.5', source: 'Anthropic release report (anthropic.com), OpenRouter (openrouter.ai), BenchmarkHeaven (benchmarkheaven.com), Zapier (zapier.com), LiteLLM (litellm.ai), and BenchLM (benchlm.ai).' },
    { model: 'GPT-5.4 nano', source: 'OpenAI model release (openai.com), Gradually AI (gradually.ai), BenchmarkHeaven (benchmarkheaven.com), Vals AI / BenchLM (benchlm.ai), and OpenRouter (openrouter.ai).' },
    { model: 'Gemini 3.1 Flash-Lite', source: 'Google DeepMind model card, Epoch AI, QAI (qai.io), Impossibl (impossibl.com), and LayerLens (layerlens.ai).' },
    { model: 'Claude Sonnet 5.5 (Not its tier)', source: 'Anthropic System Card (anthropic.com, claude.com), DataCamp (datacamp.com), Nexos AI (nexos.ai), DataLearner (datalearner.com), LLMBenchmarks (llmbenchmarks.io), and Zapier (zapier.com).' },
    { model: 'GPT-6.1 Terra (Not its tier)', source: 'OpenAI (openai.com), Artificial Analysis (artificialanalysis.ai), BenchLM (benchlm.ai), DataCamp (datacamp.com), OrcaRouter (orcarouter.ai), and AskClash (askclash.ai).' },
  ],
}
