import type { ModelPlatformProfile } from '@/components/ui/ModelPlatformDetails'

const commonModalities = [
    { label: 'Text', value: 'Supported' },
    { label: 'Image', value: 'Supported' },
    { label: 'Audio', value: 'Supported' },
    { label: 'Video', value: 'Supported' },
]

const commonEndpoints = [
    { label: 'Chat Completions', value: 'v1/chat/completions' },
    { label: 'Responses', value: 'v1/responses' },
    { label: 'Batch', value: 'v1/batch' },
    { label: 'Realtime', value: 'v1/realtime' },
    { label: 'Embeddings', value: 'v1/embeddings' },
    { label: 'Image generation', value: 'v1/images/generations' },
    { label: 'Speech generation', value: 'v1/audio/speech' },
    { label: 'Transcription', value: 'v1/audio/transcriptions' },
]

const commonFeatures = [
    { label: 'Streaming', value: 'Supported' },
    { label: 'Structured outputs', value: 'Supported' },
    { label: 'Function calling', value: 'Supported' },
    { label: 'JSON mode', value: 'Supported' },
    { label: 'Fine-tuning', value: 'Not supported' },
    { label: 'Distillation', value: 'Not supported' },
]

const commonTools = [
    { label: 'Web search', value: 'Supported' },
    { label: 'File search', value: 'Supported' },
    { label: 'Code interpreter', value: 'Supported' },
    { label: 'Apply patch', value: 'Supported' },
    { label: 'Hosted shell', value: 'Supported' },
    { label: 'MCP', value: 'Supported' },
    { label: 'Computer use', value: 'Supported' },
    { label: 'Tool search', value: 'Supported' },
]

const commonRateLimits = [
    { tier: 'Free', rpm: '250', tpm: '250,000', batchQueueLimit: '100,000' },
    { tier: 'Tier 1', rpm: '1,500', tpm: '2,000,000', batchQueueLimit: '800,000' },
    { tier: 'Tier 2', rpm: '4,000', tpm: '6,000,000', batchQueueLimit: '2,500,000' },
]

function profile(overrides: Omit<ModelPlatformProfile, 'modalities' | 'endpoints' | 'features' | 'tools' | 'rateLimits'>): ModelPlatformProfile {
    return {
        ...overrides,
        modalities: commonModalities,
        endpoints: commonEndpoints,
        features: commonFeatures,
        tools: commonTools,
        rateLimits: commonRateLimits,
    }
}

export const ngen4PlatformProfile = profile({
    name: 'NGen-4',
    variantCount: '1',
    reasoningTier: 'Highest',
    speedTier: 'Low',
    inputPrice: 'Rs 48 / 1M input tokens',
    cachedInputPrice: 'Rs 12 / 1M cached input tokens',
    outputPrice: 'Rs 88 / 1M output tokens',
    inputSupport: 'Text, image, audio, video',
    outputSupport: 'Text, image, audio, video',
    overview: 'NGen-4 has a 256K context window with a Low speed tier. Reasoning tier: Highest. Supported reasoning levels: Low, Medium, High. Input support: text, image, audio, video. Output support: text, image, audio, video.',
    overviewBullets: [
        'Context window: 256K (262,144 tokens).',
        'Speed tier: Low.',
        'Reasoning tier: Highest.',
        'Input support: text, image, audio, video. Output support: text, image, audio, video.',
        'Reasoning levels supported: Low, Medium, High.',
    ],
    reasoningLevels: ['Low', 'Medium', 'High'],
    coreStats: [
        { label: 'Context window', value: '256K (262,144 tokens)' },
        { label: 'Max output', value: '64K (65,536 tokens)' },
        { label: 'Knowledge cutoff', value: 'Jun 2024' },
        { label: 'Rate limit', value: '1,800 RPM' },
    ],
    snapshots: [
        {
            name: 'NGen-4',
            description: 'Base NGen-4 model with a 256K context window and the highest reasoning profile.',
            badge: 'Default',
            id: 'NGen4',
        },
    ],
})

export const ngen4MiniPlatformProfile = profile({
    name: 'NGen 4 Mini',
    variantCount: '1',
    reasoningTier: 'High',
    speedTier: 'Medium',
    inputPrice: 'Rs 32 / 1M input tokens',
    cachedInputPrice: 'Rs 8 / 1M cached input tokens',
    outputPrice: 'Rs 56 / 1M output tokens',
    inputSupport: 'Text, image, audio, video',
    outputSupport: 'Text, image, audio, video',
    overview: 'NGen 4 Mini has a 256K context window with a Medium speed tier. Reasoning tier: High. Input support: text, image, audio, video. Output support: text, image, audio, video.',
    overviewBullets: [
        'Context window: 256K (262,144 tokens).',
        'Speed tier: Medium.',
        'Reasoning tier: High.',
        'Input support: text, image, audio, video. Output support: text, image, audio, video.',
    ],
    coreStats: [
        { label: 'Context window', value: '256K (262,144 tokens)' },
        { label: 'Max output', value: '64K (65,536 tokens)' },
        { label: 'Knowledge cutoff', value: 'Jan 2025' },
        { label: 'Rate limit', value: '1,800 RPM' },
    ],
    snapshots: [
        {
            name: 'NGen 4 Mini',
            description: '256K context NGen 4 model with high reasoning.',
            badge: 'Default',
            id: 'ngen4-mini',
        },
    ],
})

export const ngen4LitePlatformProfile = profile({
    name: 'NGen 4 Lite',
    variantCount: '1',
    reasoningTier: 'Medium',
    speedTier: 'High',
    inputPrice: 'Rs 24 / 1M input tokens',
    cachedInputPrice: 'Rs 6 / 1M cached input tokens',
    outputPrice: 'Rs 40 / 1M output tokens',
    inputSupport: 'Text, image, audio, video',
    outputSupport: 'Text, image, audio, video',
    overview: 'NGen 4 Lite has a 256K context window with a High speed tier. Reasoning tier: Medium. Input support: text, image, audio, video. Output support: text, image, audio, video.',
    overviewBullets: [
        'Context window: 256K (262,144 tokens).',
        'Speed tier: High.',
        'Reasoning tier: Medium.',
        'Input support: text, image, audio, video. Output support: text, image, audio, video.',
    ],
    coreStats: [
        { label: 'Context window', value: '256K (262,144 tokens)' },
        { label: 'Max output', value: '64K (65,536 tokens)' },
        { label: 'Knowledge cutoff', value: 'Jan 2025' },
        { label: 'Rate limit', value: '1,200 RPM' },
    ],
    snapshots: [
        {
            name: 'NGen 4 Lite',
            description: '256K context NGen 4 Lite model with medium reasoning.',
            id: 'ngen4-lite',
        },
    ],
})

export const ngen4FlashPlatformProfile = profile({
    name: 'NGen 4 Flash',
    variantCount: '1',
    reasoningTier: 'Lowest',
    speedTier: 'Low',
    inputPrice: 'Rs 12 / 1M input tokens',
    cachedInputPrice: 'Rs 3 / 1M cached input tokens',
    outputPrice: 'Rs 20 / 1M output tokens',
    inputSupport: 'Text, image, audio, video',
    outputSupport: 'Text, image, audio, video',
    overview: 'NGen 4 Flash has a 256K context window with a Low speed tier. This is a non-reasoning model. Input support: text, image, audio, video. Output support: text, image, audio, video.',
    overviewBullets: [
        'Context window: 256K (262,144 tokens).',
        'Speed tier: Low.',
        'Reasoning levels are not available for this model.',
        'Input support: text, image, audio, video. Output support: text, image, audio, video.',
    ],
    coreStats: [
        { label: 'Context window', value: '256K (262,144 tokens)' },
        { label: 'Max output', value: '64K (65,536 tokens)' },
        { label: 'Knowledge cutoff', value: 'Jan 2025' },
        { label: 'Rate limit', value: '1,600 RPM' },
    ],
    snapshots: [
        {
            name: 'NGen 4 Flash',
            description: '256K context NGen 4 Flash model with the lowest reasoning profile.',
            badge: 'Realtime-friendly',
            id: 'ngen4-flash',
        },
    ],
    nonReasoning: true,
})

export const ngen4BlazePlatformProfile = profile({
    name: 'NGen 4 Blaze',
    variantCount: '1',
    reasoningTier: 'Low',
    speedTier: 'Highest',
    inputPrice: 'Rs 16 / 1M input tokens',
    cachedInputPrice: 'Rs 4 / 1M cached input tokens',
    outputPrice: 'Rs 28 / 1M output tokens',
    inputSupport: 'Text, image, audio, video',
    outputSupport: 'Text, image, audio, video',
    overview: 'NGen 4 Blaze has a 256K context window with a Highest speed tier. Reasoning tier: Low. Input support: text, image, audio, video. Output support: text, image, audio, video.',
    overviewBullets: [
        'Context window: 256K (262,144 tokens).',
        'Speed tier: Highest.',
        'Reasoning tier: Low.',
        'Input support: text, image, audio, video. Output support: text, image, audio, video.',
    ],
    coreStats: [
        { label: 'Context window', value: '256K (262,144 tokens)' },
        { label: 'Max output', value: '64K (65,536 tokens)' },
        { label: 'Knowledge cutoff', value: 'Jan 2025' },
        { label: 'Rate limit', value: '900 RPM' },
    ],
    snapshots: [
        {
            name: 'NGen 4 Blaze',
            description: '256K context NGen 4 Blaze model with low reasoning.',
            id: 'ngen4-blaze',
        },
    ],
})

export const ngen41LitePlatformProfile = profile({
    name: 'NGen-4.1 Lite',
    variantCount: '1',
    reasoningTier: 'Medium',
    speedTier: 'High',
    inputPrice: 'Rs 20 / 1M input tokens',
    cachedInputPrice: 'Rs 5 / 1M cached input tokens',
    outputPrice: 'Rs 36 / 1M output tokens',
    inputSupport: 'Text, image, audio, video',
    outputSupport: 'Text, image, audio, video',
    overview: 'NGen-4.1 Lite has a 256K context window with a High speed tier. Reasoning tier: Medium. The next-generation Lite model with improved benchmark performance across knowledge, reasoning, and instruction tasks.',
    overviewBullets: [
        'Context window: 256K (262,144 tokens).',
        'Speed tier: High.',
        'Reasoning tier: Medium.',
        'Input support: text, image, audio, video. Output support: text, image, audio, video.',
    ],
    coreStats: [
        { label: 'Context window', value: '256K (262,144 tokens)' },
        { label: 'Max output', value: '64K (65,536 tokens)' },
        { label: 'Knowledge cutoff', value: 'Mar 2025' },
        { label: 'Rate limit', value: '1,200 RPM' },
    ],
    snapshots: [
        {
            name: 'NGen-4.1 Lite',
            description: '256K context NGen-4.1 Lite model with medium reasoning.',
            badge: 'Default',
            id: 'ngen4.1-lite',
        },
    ],
})

export const ngen41MiniPlatformProfile = profile({
    name: 'NGen-4.1 Mini',
    variantCount: '1',
    reasoningTier: 'High',
    speedTier: 'Medium',
    inputPrice: 'Rs 28 / 1M input tokens',
    cachedInputPrice: 'Rs 7 / 1M cached input tokens',
    outputPrice: 'Rs 52 / 1M output tokens',
    inputSupport: 'Text, image, audio, video',
    outputSupport: 'Text, image, audio, video',
    overview: 'NGen-4.1 Mini has a 256K context window with a Medium speed tier. Reasoning tier: High. A next-generation mini model with strong multimodal, coding, and long-context performance competitive with frontier-class models.',
    overviewBullets: [
        'Context window: 256K (262,144 tokens).',
        'Speed tier: Medium.',
        'Reasoning tier: High.',
        'Input support: text, image, audio, video. Output support: text, image, audio, video.',
        'Reasoning levels supported: Low, Medium, High.',
    ],
    reasoningLevels: ['Low', 'Medium', 'High'],
    coreStats: [
        { label: 'Context window', value: '256K (262,144 tokens)' },
        { label: 'Max output', value: '64K (65,536 tokens)' },
        { label: 'Knowledge cutoff', value: 'Mar 2025' },
        { label: 'Rate limit', value: '1,800 RPM' },
    ],
    snapshots: [
        {
            name: 'NGen-4.1 Mini',
            description: '256K context NGen-4.1 Mini model with high reasoning.',
            badge: 'Default',
            id: 'ngen4.1-mini',
        },
    ],
})

export const ngen41ProPlatformProfile = profile({
    name: 'NGen-4.1 Pro',
    variantCount: '1',
    reasoningTier: 'Highest',
    speedTier: 'Low',
    inputPrice: 'Rs 750 / 1M input tokens',
    cachedInputPrice: 'Rs 187 / 1M cached input tokens',
    outputPrice: 'Rs 1,800 / 1M output tokens',
    inputSupport: 'Text, image, audio, video',
    outputSupport: 'Text, image, audio, video',
    overview: 'NGen-4.1 Pro has a 256K context window with a Low speed tier. Reasoning tier: Highest. The most capable NGen model with state-of-the-art performance across knowledge, reasoning, engineering, and agent benchmarks.',
    overviewBullets: [
        'Context window: 256K (262,144 tokens).',
        'Speed tier: Low.',
        'Reasoning tier: Highest.',
        'Input support: text, image, audio, video. Output support: text, image, audio, video.',
        'Reasoning levels supported: Low, Medium, High.',
    ],
    reasoningLevels: ['Low', 'Medium', 'High'],
    coreStats: [
        { label: 'Context window', value: '256K (262,144 tokens)' },
        { label: 'Max output', value: '64K (65,536 tokens)' },
        { label: 'Knowledge cutoff', value: 'Jun 2025' },
        { label: 'Rate limit', value: '1,800 RPM' },
    ],
    snapshots: [
        {
            name: 'NGen-4.1 Pro',
            description: 'Base NGen-4.1 Pro model with the highest reasoning profile and state-of-the-art benchmark performance.',
            badge: 'Default',
            id: 'ngen4.1-pro',
        },
    ],
})

export const ngen43ProPlatformProfile = profile({
    name: 'NGen-4.3 Pro',
    variantCount: '1',
    reasoningTier: 'Highest',
    speedTier: 'Low',
    inputPrice: 'Rs 750 / 1M input tokens',
    cachedInputPrice: 'Rs 187 / 1M cached input tokens',
    outputPrice: 'Rs 1,800 / 1M output tokens',
    inputSupport: 'Text, image, audio, video',
    outputSupport: 'Text, image, audio, video',
    overview: 'NGen-4.3 Pro is the newest frontier model in the NGen family, designed for long-horizon reasoning, software engineering, computer use, and multimodal agentic work.',
    overviewBullets: [
        'Context window: 1M (1,048,576 tokens).',
        'Maximum output: 248,320 tokens.',
        'Reasoning tier: Highest.',
        'Input support: text, image, audio, video. Output support: text, image, audio, video.',
        'Reasoning levels supported: Low, Medium, High, Extended.',
    ],
    reasoningLevels: ['Low', 'Medium', 'High', 'Extended'],
    coreStats: [
        { label: 'Context window', value: '1M (1,048,576 tokens)' },
        { label: 'Max output', value: '248,320 tokens' },
        { label: 'Knowledge cutoff', value: 'Jun 2025' },
        { label: 'Rate limit', value: '1,800 RPM' },
    ],
    snapshots: [
        {
            name: 'NGen-4.3 Pro',
            description: 'Million-token frontier model with the highest reasoning profile and extended output generation.',
            badge: 'Default',
            id: 'ngen-4.3-pro',
        },
    ],
})

export const ngen45VayuPlatformProfile = profile({
    name: 'NGen-4.5 Vayu',
    variantCount: '1',
    reasoningTier: 'Highest',
    speedTier: 'Highest · 400 tokens/s',
    inputPrice: '$3.65 / 1M input tokens',
    cachedInputPrice: '$1.10 / 1M cached input tokens',
    outputPrice: '$11.35 / 1M output tokens',
    inputSupport: 'Text, image, audio, video',
    outputSupport: 'Text, audio',
    overview: 'NGen-4.5 Vayu is our new flagship frontier model. It matches NGen-4.3 Pro intelligence while generating up to 400 tokens per second, and is served from TNSA regions India South, India Central, and US East-1.',
    overviewBullets: [
        'Output speed: up to 400 tokens per second.',
        'Intelligence: matches NGen-4.3 Pro.',
        'Context window: 128K (131,072 tokens), extendable up to 1M (1,048,576 tokens).',
        'Maximum output: 131,072 tokens.',
        'Rate limits: up to 1,000 requests/minute and 250,000 tokens/minute.',
        'Available regions: India South, India Central, US East-1.',
        'Reasoning levels supported: Low, Medium, High, Extended.',
    ],
    reasoningLevels: ['Low', 'Medium', 'High', 'Extended'],
    coreStats: [
        { label: 'Output speed', value: '400 tokens/s' },
        { label: 'Context window', value: '131,072 tokens (extendable to 1,048,576)' },
        { label: 'Max output', value: '131,072 tokens' },
        { label: 'Rate limit', value: '1,000 RPM · 250,000 TPM' },
    ],
    snapshots: [
        {
            name: 'NGen-4.5 Vayu',
            description: 'Flagship frontier model with NGen-4.3 Pro intelligence at 400 tokens per second.',
            badge: 'Default',
            id: 'ngen-4.5-vayu',
        },
    ],
})

export const ngen45AnuPlatformProfile = profile({
    name: 'NGen-4.5 Anu',
    variantCount: '2',
    reasoningTier: 'High',
    speedTier: 'Fast · 120 tokens/s',
    inputPrice: '$1.80 / 1M input tokens',
    cachedInputPrice: '$0.54 / 1M cached input tokens',
    outputPrice: '$8.00 / 1M output tokens',
    inputSupport: 'Text, image, audio',
    outputSupport: 'Text',
    overview: 'NGen-4.5 Anu is our compact mini model in the NGen-4.5 series. It delivers strong coding, reasoning, and agentic performance at 120 tokens per second with a 262K context window (also available in a 1M-token version), served from India South and India Central.',
    overviewBullets: [
        'Output speed: up to 120 tokens per second.',
        'Context window: 256K (262,144 tokens), also available in a 1M (1,048,576 tokens) version.',
        'Maximum output: 131,072 tokens.',
        'Input support: text, image, audio. Output support: text.',
        'Rate limits: up to 1,000 requests/minute.',
        'Available regions: India South, India Central.',
    ],
    reasoningLevels: ['Low', 'Medium', 'High'],
    coreStats: [
        { label: 'Output speed', value: '120 tokens/s' },
        { label: 'Context window', value: '262,144 tokens (also 1,048,576)' },
        { label: 'Max output', value: '131,072 tokens' },
        { label: 'Rate limit', value: '1,000 RPM' },
    ],
    snapshots: [
        {
            name: 'NGen-4.5 Anu',
            description: 'Compact mini model in the NGen-4.5 series at 120 tokens per second.',
            badge: 'Default',
            id: 'ngen-4.5-anu',
        },
        {
            name: 'NGen-4.5 Anu 1M',
            description: 'Long-context 1,048,576-token version of NGen-4.5 Anu.',
            id: 'ngen-4.5-anu-1m',
        },
    ],
})

export const ngen45KanaPlatformProfile = profile({
    name: 'NGen-4.5 Kana',
    variantCount: '2',
    reasoningTier: 'Medium',
    speedTier: 'Fast · 120 tokens/s',
    inputPrice: '$0.50 / 1M input tokens',
    cachedInputPrice: '$0.15 / 1M cached input tokens',
    outputPrice: '$4.00 / 1M output tokens',
    inputSupport: 'Text, image, audio',
    outputSupport: 'Text',
    overview: 'NGen-4.5 Kana is our ultra-efficient lite model in the NGen-4.5 series. It delivers 120 tokens per second with a 262K context window (also available in a 1M-token version) at $0.50 input / $4.00 output per 1M tokens, served from India South and India Central.',
    overviewBullets: [
        'Output speed: up to 120 tokens per second.',
        'Context window: 256K (262,144 tokens), also available in a 1M (1,048,576 tokens) version.',
        'Maximum output: 131,072 tokens.',
        'Input support: text, image, audio. Output support: text.',
        'Rate limits: up to 1,000 requests/minute.',
        'Available regions: India South, India Central.',
    ],
    reasoningLevels: ['Low', 'Medium', 'High'],
    coreStats: [
        { label: 'Output speed', value: '120 tokens/s' },
        { label: 'Context window', value: '262,144 tokens (also 1,048,576)' },
        { label: 'Max output', value: '131,072 tokens' },
        { label: 'Rate limit', value: '1,000 RPM' },
    ],
    snapshots: [
        {
            name: 'NGen-4.5 Kana',
            description: 'Ultra-efficient lite model in the NGen-4.5 series at 120 tokens per second.',
            badge: 'Default',
            id: 'ngen-4.5-kana',
        },
        {
            name: 'NGen-4.5 Kana 1M',
            description: 'Long-context 1,048,576-token version of NGen-4.5 Kana.',
            id: 'ngen-4.5-kana-1m',
        },
    ],
})

export const ngen45AgniPlatformProfile = profile({
    name: 'NGen-4.5 Agni',
    variantCount: '2',
    reasoningTier: 'Highest',
    speedTier: 'Standard · 30 tokens/s',
    inputPrice: '$10.00 / 1M input tokens',
    cachedInputPrice: '$1.50 / 1M cached input tokens',
    outputPrice: '$20.00 / 1M output tokens',
    inputSupport: 'Text, image, audio',
    outputSupport: 'Text',
    overview: 'NGen-4.5 Agni is a large reasoning and agentic model in the NGen-4.5 series, delivering 30 tokens per second with a 262K context window (1M version available) from India South and India Central. The currently deployed endpoint is a Preview release running a separate checkpoint currently used for RL on the main model; published benchmarks reflect the full version.',
    overviewBullets: [
        'Output speed: up to 30 tokens per second.',
        'Context window: 256K (262,144 tokens), also available in a 1M (1,048,576 tokens) version.',
        'Maximum output: 131,072 tokens.',
        'Input support: text, image, audio. Output support: text.',
        'Rate limits: up to 1,000 requests/minute.',
        'Cached input pricing: $1.50 per 1M tokens (15% of input price).',
        'Deployment status: Preview checkpoint (currently used for RL on the main model); benchmarks reflect the full version.',
        'Available regions: India South, India Central.',
    ],
    reasoningLevels: ['Low', 'Medium', 'High', 'Extended'],
    coreStats: [
        { label: 'Output speed', value: '30 tokens/s' },
        { label: 'Context window', value: '262,144 tokens (also 1,048,576)' },
        { label: 'Max output', value: '131,072 tokens' },
        { label: 'Rate limit', value: '1,000 RPM' },
    ],
    snapshots: [
        {
            name: 'NGen-4.5 Agni (Preview)',
            description: 'Currently deployed preview checkpoint being used for RL on the main model.',
            badge: 'Preview',
            id: 'ngen-4.5-agni-preview',
        },
        {
            name: 'NGen-4.5 Agni 1M',
            description: 'Long-context 1,048,576-token version of NGen-4.5 Agni.',
            id: 'ngen-4.5-agni-1m',
        },
    ],
})

export const ngen45IraPlatformProfile = profile({
    name: 'NGen-4.5 Ira',
    variantCount: '2',
    reasoningTier: 'Highest',
    speedTier: 'Fast · ~80 tokens/s',
    inputPrice: '$4.00 / 1M input tokens',
    cachedInputPrice: '$0.60 / 1M cached input tokens',
    outputPrice: '$6.00 / 1M output tokens',
    inputSupport: 'Text, image, audio',
    outputSupport: 'Text',
    overview: 'NGen-4.5 Ira is our balanced high-capability multimodal and agentic model in the NGen-4.5 series, delivering around 80 tokens per second with a 262K context window (1M version available) at $4.00 input / $6.00 output per 1M tokens, served from India South and India Central. The currently deployed endpoint is a Preview release running a separate checkpoint currently used for RL on the main model; published benchmarks reflect the full version.',
    overviewBullets: [
        'Output speed: around 80 tokens per second.',
        'Context window: 256K (262,144 tokens), also available in a 1M (1,048,576 tokens) version.',
        'Maximum output: 131,072 tokens.',
        'Input support: text, image, audio. Output support: text.',
        'Rate limits: up to 1,000 requests/minute.',
        'Cached input pricing: $0.60 per 1M tokens (15% of input price).',
        'Deployment status: Preview checkpoint (currently used for RL on the main model); benchmarks reflect the full version.',
        'Available regions: India South, India Central.',
    ],
    reasoningLevels: ['Low', 'Medium', 'High', 'Extended'],
    coreStats: [
        { label: 'Output speed', value: '~80 tokens/s' },
        { label: 'Context window', value: '262,144 tokens (also 1,048,576)' },
        { label: 'Max output', value: '131,072 tokens' },
        { label: 'Rate limit', value: '1,000 RPM' },
    ],
    snapshots: [
        {
            name: 'NGen-4.5 Ira (Preview)',
            description: 'Currently deployed preview checkpoint being used for RL on the main model.',
            badge: 'Preview',
            id: 'ngen-4.5-ira-preview',
        },
        {
            name: 'NGen-4.5 Ira 1M',
            description: 'Long-context 1,048,576-token version of NGen-4.5 Ira.',
            id: 'ngen-4.5-ira-1m',
        },
    ],
})

export const ngen5IraPreviewPlatformProfile = profile({
    name: 'NGen-5 Ira Preview',
    variantCount: '2',
    reasoningTier: 'Highest',
    speedTier: 'Fast · ~80 tokens/s',
    inputPrice: '$4.00 / 1M input tokens',
    cachedInputPrice: '$0.60 / 1M cached input tokens',
    outputPrice: '$6.00 / 1M output tokens',
    inputSupport: 'Text, image, audio, video',
    outputSupport: 'Text',
    overview: 'NGen-5 Ira Preview is the first preview model in our NGen-5 series, delivering next-generation multimodal reasoning, software engineering, and agentic workflow performance at ~80 tokens per second with a 262K context window (1M version available), served from India South and India Central.',
    overviewBullets: [
        'Output speed: around 80 tokens per second.',
        'Context window: 256K (262,144 tokens), also available in a 1M (1,048,576 tokens) version.',
        'Maximum output: 131,072 tokens.',
        'Input support: text, image, audio, video. Output support: text.',
        'Rate limits: up to 1,000 requests/minute.',
        'Cached input pricing: $0.60 per 1M tokens (15% of input price).',
        'Deployment status: Preview release in the NGen-5 series.',
        'Available regions: India South, India Central.',
    ],
    reasoningLevels: ['Low', 'Medium', 'High', 'Extended'],
    coreStats: [
        { label: 'Output speed', value: '~80 tokens/s' },
        { label: 'Context window', value: '262,144 tokens (also 1,048,576)' },
        { label: 'Max output', value: '131,072 tokens' },
        { label: 'Rate limit', value: '1,000 RPM' },
    ],
    snapshots: [
        {
            name: 'NGen-5 Ira Preview',
            description: 'Preview release of NGen-5 Ira with next-generation coding, agentic, and multimodal reasoning.',
            badge: 'Preview',
            id: 'ngen-5-ira-preview',
        },
        {
            name: 'NGen-5 Ira Preview 1M',
            description: 'Long-context 1,048,576-token version of NGen-5 Ira Preview.',
            id: 'ngen-5-ira-preview-1m',
        },
    ],
})

export const ngen47KanaPlatformProfile = profile({
    name: 'NGen-4.7 Kana',
    variantCount: '2',
    reasoningTier: 'High',
    speedTier: 'Fast · 140 tokens/s',
    inputPrice: '$0.50 / 1M input tokens',
    cachedInputPrice: '$0.15 / 1M cached input tokens',
    outputPrice: '$4.00 / 1M output tokens',
    inputSupport: 'Text, image, audio',
    outputSupport: 'Text',
    overview: 'NGen-4.7 Kana is our next-generation ultra-efficient lite model in the NGen-4.7 series, engineered for high-volume coding, agentic tool use, office work, deep research, and reasoning. Supports both Thinking mode and fast Non-Thinking mode, served from India South and India Central.',
    overviewBullets: [
        'Output speed: up to 140 tokens per second.',
        'Context window: 256K (262,144 tokens), also available in a 1M (1,048,576 tokens) version.',
        'Maximum output: 131,072 tokens.',
        'Modes: Thinking mode (preserve_thinking=true) and fast Non-Thinking mode (enable_thinking=False).',
        'Input support: text, image, audio. Output support: text.',
        'Rate limits: up to 1,000 requests/minute.',
        'Available regions: India South, India Central.',
    ],
    reasoningLevels: ['Non-Thinking', 'Low', 'Medium', 'High'],
    coreStats: [
        { label: 'Output speed', value: '140 tokens/s' },
        { label: 'Context window', value: '262,144 tokens (also 1,048,576)' },
        { label: 'Max output', value: '131,072 tokens' },
        { label: 'Rate limit', value: '1,000 RPM' },
    ],
    snapshots: [
        {
            name: 'NGen-4.7 Kana',
            description: 'Ultra-efficient lite model in the NGen-4.7 series with Thinking and Non-Thinking modes.',
            badge: 'Default',
            id: 'ngen-4.7-kana',
        },
        {
            name: 'NGen-4.7 Kana 1M',
            description: 'Long-context 1,048,576-token version of NGen-4.7 Kana.',
            id: 'ngen-4.7-kana-1m',
        },
    ],
})

export const ngen47AnuPlatformProfile = profile({
    name: 'NGen-4.7 Anu',
    variantCount: '2',
    reasoningTier: 'High',
    speedTier: 'Fast · 130 tokens/s',
    inputPrice: '$1.80 / 1M input tokens',
    cachedInputPrice: '$0.54 / 1M cached input tokens',
    outputPrice: '$8.00 / 1M output tokens',
    inputSupport: 'Text, image, audio',
    outputSupport: 'Text',
    overview: 'NGen-4.7 Anu is our upgraded compact mini model in the NGen-4.7 series, advancing coding, reasoning, and agentic accuracy over NGen-4.5 Anu at 130 tokens per second with a 262K context window (also available in a 1M-token version), served from India South and India Central.',
    overviewBullets: [
        'Output speed: up to 130 tokens per second.',
        'Context window: 256K (262,144 tokens), also available in a 1M (1,048,576 tokens) version.',
        'Maximum output: 131,072 tokens.',
        'Input support: text, image, audio. Output support: text.',
        'Rate limits: up to 1,000 requests/minute.',
        'Available regions: India South, India Central.',
    ],
    reasoningLevels: ['Low', 'Medium', 'High'],
    coreStats: [
        { label: 'Output speed', value: '130 tokens/s' },
        { label: 'Context window', value: '262,144 tokens (also 1,048,576)' },
        { label: 'Max output', value: '131,072 tokens' },
        { label: 'Rate limit', value: '1,000 RPM' },
    ],
    snapshots: [
        {
            name: 'NGen-4.7 Anu',
            description: 'Upgraded compact mini model in the NGen-4.7 series at 130 tokens per second.',
            badge: 'Default',
            id: 'ngen-4.7-anu',
        },
        {
            name: 'NGen-4.7 Anu 1M',
            description: 'Long-context 1,048,576-token version of NGen-4.7 Anu.',
            id: 'ngen-4.7-anu-1m',
        },
    ],
})

export const ngen49AgniPlatformProfile = profile({
    name: 'NGen-4.9 Agni',
    variantCount: '2',
    reasoningTier: 'Highest',
    speedTier: 'Fast · ~60 tokens/s',
    inputPrice: '$6.00 / 1M input tokens',
    cachedInputPrice: '$0.90 / 1M cached input tokens',
    outputPrice: '$14.00 / 1M output tokens',
    inputSupport: 'Text, image, audio, video',
    outputSupport: 'Text',
    overview: 'NGen-4.9 Agni is our next-generation agentic reasoning, software engineering, and multimodal model in the NGen-4.9 series — delivering strong DeepSWE coding, automation, multimodal vision, multilingual QA, and agent security at ~60 tokens per second with a 262K context window (1M version available), served from India South and India Central.',
    overviewBullets: [
        'Output speed: around 60 tokens per second.',
        'Context window: 256K (262,144 tokens), also available in a 1M (1,048,576 tokens) version.',
        'Maximum output: 131,072 tokens.',
        'Input support: text, image, audio, video. Output support: text.',
        'Rate limits: up to 1,000 requests/minute.',
        'Cached input pricing: $0.90 per 1M tokens (15% of input price).',
        'Available regions: India South, India Central.',
    ],
    reasoningLevels: ['Low', 'Medium', 'High', 'Extended'],
    coreStats: [
        { label: 'Output speed', value: '~60 tokens/s' },
        { label: 'Context window', value: '262,144 tokens (also 1,048,576)' },
        { label: 'Max output', value: '131,072 tokens' },
        { label: 'Rate limit', value: '1,000 RPM' },
    ],
    snapshots: [
        {
            name: 'NGen-4.9 Agni',
            description: 'Agentic reasoning, coding, and multimodal model in the NGen-4.9 series.',
            badge: 'Default',
            id: 'ngen-4.9-agni',
        },
        {
            name: 'NGen-4.9 Agni 1M',
            description: 'Long-context 1,048,576-token version of NGen-4.9 Agni.',
            id: 'ngen-4.9-agni-1m',
        },
    ],
})

export const ngen41PlatformProfile = profile({
    name: 'NGen-4.1',
    variantCount: '1',
    reasoningTier: 'Highest',
    speedTier: 'Low',
    inputPrice: 'Rs 500 / 1M input tokens',
    cachedInputPrice: 'Rs 125 / 1M cached input tokens',
    outputPrice: 'Rs 1,000 / 1M output tokens',
    inputSupport: 'Text, image, audio, video',
    outputSupport: 'Text, image, audio, video',
    overview: 'NGen-4.1 has a 256K context window with a Low speed tier. Reasoning tier: Highest. The next-generation flagship model with leading performance across knowledge, reasoning, engineering, and agent benchmarks.',
    overviewBullets: [
        'Context window: 256K (262,144 tokens).',
        'Speed tier: Low.',
        'Reasoning tier: Highest.',
        'Input support: text, image, audio, video. Output support: text, image, audio, video.',
        'Reasoning levels supported: Low, Medium, High.',
    ],
    reasoningLevels: ['Low', 'Medium', 'High'],
    coreStats: [
        { label: 'Context window', value: '256K (262,144 tokens)' },
        { label: 'Max output', value: '64K (65,536 tokens)' },
        { label: 'Knowledge cutoff', value: 'Jun 2025' },
        { label: 'Rate limit', value: '1,800 RPM' },
    ],
    snapshots: [
        {
            name: 'NGen-4.1',
            description: 'Base NGen-4.1 model with the highest reasoning profile and leading benchmark performance.',
            badge: 'Default',
            id: 'ngen4.1',
        },
    ],
})
