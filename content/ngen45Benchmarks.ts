import type { PlatformBenchmarkDataset } from '@/components/ui/PlatformBenchmarks'

export const ngen45AnuBenchmarks: PlatformBenchmarkDataset = {
  models: [
    'Claude Haiku 5.5',
    'GPT-6 Luna',
    'Gemini 4 Hydrogen',
    'Claude Sonnet 4.6',
    'Sarvam 105B',
    'Claude Sonnet 5.5',
    'GPT-6.1 Terra',
  ],
  keys: [
    'claude_haiku_55',
    'gpt6_luna',
    'gemini4_hydrogen',
    'claude_sonnet_46',
    'sarvam_105b',
    'claude_sonnet_55',
    'gpt_61_terra',
  ],
  outOfTierCount: 2,
  outOfTierLabel: 'Not its tier',
  groups: [
    {
      name: 'Coding',
      rows: [
        ['Terminal-Bench 2.1', 49.8, null, null, null, 67.0, null, null, null],
        ['SWE-bench Verified', 74.8, null, null, null, 79.6, 45.0, null, null],
        ['SWE-bench Pro', 50.4, 64.8, null, null, 58.1, null, 81.3, null],
        ['SWE-bench Multilingual', 57.4, 83.7, null, null, null, null, null, null],
      ],
    },
    {
      name: 'Reasoning',
      rows: [
        ['GPQA Diamond', 91.2, 89.6, 90.9, 96.8, 89.9, 78.7, 95.6, 94.3],
        ['HLE — No tools', 21.4, 45.9, 22.2, 58.8, 33.2, 11.2, 34.0, 47.3],
        ['HLE — With tools', 32.5, 57.4, null, null, 49.0, null, null, null],
      ],
    },
  ],
  sources: [
    { model: 'NGen-4.5 Anu', source: 'TNSA internal evaluations.' },
    { model: 'Claude Haiku 5.5', source: 'Anthropic System Card (anthropic.com, claude.com), LiteLLM (litellm.ai), and 360digitaltransformation.com.' },
    { model: 'GPT-6 Luna', source: 'Nexos AI (nexos.ai), Respan (respan.ai), and Gradually AI (gradually.ai).' },
    { model: 'Gemini 4 Hydrogen', source: 'Google DeepMind (blog.google), DataCamp (datacamp.com), and Epoch AI / Nexos AI (nexos.ai).' },
    { model: 'Claude Sonnet 4.6', source: 'Anthropic System Card (claude.com), DataCamp (datacamp.com), RankedAGI (rankedagi.com), and AI Release Tracker (aireleasetracker.com).' },
    { model: 'Sarvam 105B', source: 'Sarvam AI official evaluation report (sarvam.ai).' },
    { model: 'Claude Sonnet 5.5 (Not its tier)', source: 'Anthropic System Card (anthropic.com), Fullstack (fullstack.com), and Scale AI / HLE (lastexam.ai, scale.com).' },
    { model: 'GPT-6.1 Terra (Not its tier)', source: 'AskClash (askclash.ai) and DataCamp (datacamp.com).' },
  ],
}

export const ngen45KanaBenchmarks: PlatformBenchmarkDataset = {
  models: [
    'GPT-5.4 nano',
    'Gemini 3.1 Flash-Lite',
    'Claude Haiku 4.5',
    'Sarvam 30B',
  ],
  keys: [
    'gpt54_nano',
    'gemini31_flash_lite',
    'claude_haiku_45',
    'sarvam_30b',
  ],
  groups: [
    {
      name: 'Coding',
      rows: [
        ['Terminal-Bench 2.1', 22.1, 41.6, 31.0, 41.2, null],
        ['SWE-bench Verified', 55.3, 69.8, null, 73.3, 34.0],
        ['SWE-bench Pro', 32.4, 52.4, 38.3, null, null],
      ],
    },
    {
      name: 'Reasoning',
      rows: [
        ['GPQA Diamond', 83.7, 82.8, 81.8, 71.2, 66.5],
        ['HLE — No tools', 15.3, 15.9, 8.6, null, 7.5],
      ],
    },
  ],
  sources: [
    { model: 'NGen-4.5 Kana', source: 'TNSA internal evaluations.' },
    { model: 'GPT-5.4 nano', source: 'OpenAI model release (openai.com), Vals AI / BenchLM (benchlm.ai), and OpenRouter (openrouter.ai).' },
    { model: 'Gemini 3.1 Flash-Lite', source: 'Google DeepMind model card (sugra.systems), Epoch AI, and LayerLens (layerlens.ai).' },
    { model: 'Claude Haiku 4.5', source: 'Anthropic release report (anthropic.com), LiteLLM (litellm.ai), and BenchLM (benchlm.ai).' },
    { model: 'Sarvam 30B', source: 'Sarvam AI & Hugging Face model card (sarvam.ai, huggingface.co, qai.io).' },
  ],
}

export const ngen45AgniBenchmarks: PlatformBenchmarkDataset = {
  models: [
    'GPT-6 Sol',
    'GPT-6.1 Sol',
    'Claude Opus 5',
    'Gemini 4 Carbon',
    'Gemini 4 Argon',
    'Sarvam 105B',
    'Kimi K3.1 Pro',
    'GPT-6.2 Astra',
    'Claude Fable 5.2',
  ],
  keys: [
    'gpt6_sol',
    'gpt61_sol',
    'claude_opus_5',
    'gemini4_carbon',
    'gemini4_argon',
    'sarvam_105b',
    'kimi_k31_pro',
    'gpt62_astra',
    'claude_fable_52',
  ],
  outOfTierCount: 2,
  outOfTierLabel: 'Not its tier',
  groups: [
    {
      name: 'Coding',
      rows: [
        ['DeepSWE v1.1', 63.7, 68.8, 75.2, 68.8, null, 77.9, null, 75.5, null, 74.3],
        ['Terminal-Bench 4.1', 21.9, 50.3, 60.9, 65.8, 64.5, 55.5, null, 59.7, 66.2, 65.8],
        ['FrontierCode-AA 2.0', 16.6, 43.8, 39.6, 47.3, 42.6, 26.3, null, null, 49.0, 49.1],
        ['NL2Repo', 53.3, 56.8, null, 71.5, null, null, null, null, null, null],
      ],
    },
    {
      name: 'Agents & Work',
      rows: [
        ['APEX Agents v1.1', 60.8, 66.6, 60.0, 65.8, 84.2, 82.4, null, 65.5, 72.2, null],
        ['AutomationBench-AA', 59.6, null, null, 26.9, 77.8, 77.5, null, 73.3, 77.2, 51.4],
        ['Work360', 44.2, null, null, null, null, null, null, null, null, null],
      ],
    },
    {
      name: 'Reasoning & Multimodal',
      rows: [
        ['GPQA Diamond', 89.1, 94.4, 95.4, 95.2, 96.5, 96.4, 78.7, 94.2, 97.0, 96.0],
        ['HealthBench Professional', 48.8, 60.8, 64.2, 59.8, null, 55.0, null, 57.2, 66.3, 68.1],
        ['Chartography', 28.8, null, null, 64.4, 72.5, 71.6, null, null, null, 73.4],
        ['VideoIndex', 54.5, null, null, null, null, 76.8, null, null, null, null],
      ],
    },
  ],
  sources: [
    { model: 'NGen-4.5 Agni', source: 'TNSA internal evaluations (full model; deployed endpoint is an RL Preview checkpoint).' },
    { model: 'GPT-6 Sol', source: 'OpenAI (openai.com), Terminal-Bench (tbench.ai), BenchLM (benchlm.ai), AGIRanker (agiranker.com), and AIB (aib.vote).' },
    { model: 'GPT-6.1 Sol', source: 'OpenAI DevDay release (openai.com), LLM-Stats (llm-stats.com), Cognition (cognition.com), BenchLM (benchlm.ai), Nexos AI (nexos.ai), and Epoch AI (epoch.ai).' },
    { model: 'Claude Opus 5', source: 'Anthropic, Terminal-Bench (tbench.ai), Cognition (cognition.com), BenchLM (benchlm.ai), AI Release Tracker (aireleasetracker.com), and AIB (aib.vote).' },
    { model: 'Gemini 4 Carbon', source: 'Google DeepMind (deepmind.google), Terminal-Bench (tbench.ai), BenchLM (benchlm.ai), BenchLeader (benchleader.com), and Epoch AI.' },
    { model: 'Gemini 4 Argon', source: 'Google DeepMind (blog.google), Terminal-Bench (tbench.ai), BenchLeader (benchleader.com), BenchLM (benchlm.ai), AskClash (askclash.ai), and OpenReview (openreview.net).' },
    { model: 'Sarvam 105B', source: 'Sarvam AI official evaluation report (sarvam.ai).' },
    { model: 'Kimi K3.1 Pro', source: 'Moonshot AI model card (kimi.ai, deepinfra.com), Terminal-Bench (tbench.ai), BenchLM (benchlm.ai), AskClash (askclash.ai), and OpenRouter (openrouter.ai).' },
    { model: 'GPT-6.2 Astra (Not its tier)', source: 'Artificial Analysis (artificialanalysis.ai), BenchLM (benchlm.ai), LLMBenchmarks (llmbenchmarks.io), and Fireworks AI (fireworks.ai).' },
    { model: 'Claude Fable 5.2 (Not its tier)', source: 'Anthropic (claude.com), Artificial Analysis (artificialanalysis.ai), Terminal-Bench (tbench.ai), Traictory (traictory.com), Zapier (zapier.com), and Layer3 Labs (layer3labs.io).' },
  ],
}

export const ngen45IraBenchmarks: PlatformBenchmarkDataset = {
  models: [
    'Claude Sonnet 5.5',
    'Claude Sonnet 5',
    'Gemini 4 Argon',
    'Claude Opus 5',
    'GPT-6.1 Terra',
    'GPT-6.2 Sol',
    'Gemini 4 Neon',
  ],
  keys: [
    'claude_sonnet_55',
    'claude_sonnet_5',
    'gemini4_argon',
    'claude_opus_5',
    'gpt_61_terra',
    'gpt62_sol',
    'gemini4_neon',
  ],
  outOfTierCount: 2,
  outOfTierLabel: 'Not its tier',
  groups: [
    {
      name: 'Coding',
      rows: [
        ['Terminal-Bench 2.1', 75.6, null, 74.6, null, 89.1, null, null, null],
        ['SWE-bench Pro', 63.9, 81.3, 63.2, null, 74.8, 62.5, 66.3, null],
        ['NL2Repo-Bench', 44.0, null, null, 68.2, 71.5, null, null, null],
        ['DeepSWE 1.1', 43.9, 71.0, 63.4, 77.9, 68.8, null, 68.8, null],
        ['LiveCodeBench v6', 92.6, null, 82.4, 79.4, 93.5, null, null, null],
      ],
    },
    {
      name: 'General & Reasoning',
      rows: [
        ['GPQA Diamond', 91.4, 95.6, 91.1, 96.4, 95.2, 94.3, 96.0, 96.3],
        ['HLE — No tools', 32.0, 34.0, 43.2, 57.1, 56.3, 47.3, 64.0, 71.3],
        ['IFBench', 81.9, null, null, 79.5, 88.4, null, null, null],
      ],
    },
    {
      name: 'Computer Use',
      rows: [
        ['OSWorld-Verified', 86.8, 83.9, 81.2, 69.2, 82.1, 74.2, 60.5, 77.6],
        ['WebArena-Verified', 67.1, null, null, null, 74.6, null, null, null],
        ['AndroidWorld', 84.4, null, null, 69.1, 83.5, null, null, null],
      ],
    },
    {
      name: 'Vision & Document',
      rows: [
        ['MathVision (No CI)', 92.3, null, null, null, 78.5, 87.4, null, null],
        ['CharXiv (No CI)', 86.2, 84.8, 77.0, null, 83.0, null, null, 84.5],
        ['OmniDocBench 1.5', 93.4, 92.1, null, 90.0, 92.8, null, null, null],
        ['RealWorldQA', 88.0, null, 88.5, null, 88.5, null, null, null],
      ],
    },
  ],
  sources: [
    { model: 'NGen-4.5 Ira', source: 'TNSA internal evaluations (full model; deployed endpoint is an RL Preview checkpoint).' },
    { model: 'Claude Sonnet 5.5', source: 'Anthropic System Card (claude.com, anthropic.com), BenchLM (benchlm.ai), Respan (respan.ai), Scale AI (scale.com), DocsBot (docsbot.ai), and DigitalOcean (digitalocean.com).' },
    { model: 'Claude Sonnet 5', source: 'Anthropic System Card (claude.com), Terminal-Bench (tbench.ai), BenchLeader (benchleader.com), OpenRouter / Vals AI (openrouter.ai), RankedAGI (rankedagi.com), Apidog (apidog.com), BenchGen (benchgen.com), and LLM-Stats (llm-stats.com).' },
    { model: 'Gemini 4 Argon', source: 'Google DeepMind (blog.google), LLM-Stats (llm-stats.com), FutureAGI (futureagi.com), AskClash (askclash.ai), AI Release Tracker (aireleasetracker.com), LLMBoard (llmboard.ai), and ExplainX (explainx.ai).' },
    { model: 'Claude Opus 5', source: 'Anthropic published evaluations & TNSA comparative benchmark suite.' },
    { model: 'GPT-6.1 Terra', source: 'OpenAI, AskClash (askclash.ai), OrcaRouter (orcarouter.ai), LumiChats (lumichats.com), and DocsBot (docsbot.ai).' },
    { model: 'GPT-6.2 Sol (Not its tier)', source: 'BenchGap (benchgap.net), UseRightAI (userightai.com), AtomicAgent (atomicagent.io), and Armes AI (armes.ai).' },
    { model: 'Gemini 4 Neon (Not its tier)', source: 'Google DeepMind (deepmind.google, blog.google), LLMModels (llmmodels.org), Analytics Vidhya (analyticsvidhya.com), and Puter (puter.com).' },
  ],
}
