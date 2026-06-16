import { SOUND_PACK_COSTS } from '../economy/constants';

export type SoundPackId = 'arcade' | 'gothic' | 'retro' | 'nature';

export interface SoundPackDefinition {
  id: SoundPackId;
  name: string;
  description: string;
  cost: number | null;
  unlockLevel: number | null;
}

export const DEFAULT_SOUND_PACK: SoundPackId = 'arcade';

export const SOUND_PACKS: SoundPackDefinition[] = [
  { id: 'arcade', name: 'Default Arcade', description: 'Punchy arcade energy.', cost: null, unlockLevel: null },
  { id: 'gothic', name: 'Gothic', description: 'Dark organ hits, dramatic stings.', cost: SOUND_PACK_COSTS.gothic, unlockLevel: 40 },
  { id: 'retro', name: 'Retro', description: '8-bit chiptune.', cost: SOUND_PACK_COSTS.retro, unlockLevel: null },
  { id: 'nature', name: 'Nature', description: 'Wooden block hits, ambient forest.', cost: SOUND_PACK_COSTS.nature, unlockLevel: null },
];

export function getSoundPack(id: SoundPackId): SoundPackDefinition {
  return SOUND_PACKS.find((p) => p.id === id) ?? SOUND_PACKS[0];
}
