export type Theme = {
  id: string;
  name: string;
  description: string;
  prompts: string[];
}

export const themes = [
  {
    id: 'monochrome',
    name: 'Monochrome',
    description: 'Wear an outfit in shades of one color only',
    prompts: [
      'monochromatic outfit single color',
      'all one color clothing ensemble',
      'tonal dressing outfit',
      'monochrome fashion look'
    ]
  },
  {
    id: 'streetwear',
    name: 'Streetwear',
    description: 'Create an urban causal look with oversized fits and statement sneakers',
    prompts: [
      'streetwear fashion outfit',
      'urban casual clothing with oversized fit',
      'hip hop style street fashion',
      'trendy street style outfit with sneakers'
    ]
  },
  {
    id: 'layering',
    name: 'Layering',
    description: 'Show off your layering skills with at least 3 visible layers',
    prompts: [
      'layered outfit multiple clothing layers',
      'fashion with visible layering',
      'complex layered clothing ensemble',
      'outfit with three or more layers'
    ]
  },
  {
    id: 'vintage',
    name: 'Vintage',
    description: 'Channel retro fashion from any past decade',
    prompts: [
      'vintage retro fashion outfit',
      'retro style clothing',
      'vintage inspired outfit',
      'throwback fashion look'
    ]
  },
  {
    id: 'minimalist',
    name: 'Minimalist Chic',
    description: 'Keep it simple with clean lines and neutral colors',
    prompts: [
      'minimalist fashion outfit',
      'simple clean clothing aesthetic',
      'neutral minimalist style',
      'understated elegant outfit'
    ]
  },
]