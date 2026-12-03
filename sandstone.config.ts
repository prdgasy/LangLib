import type { SandstoneConfig } from 'sandstone'

export default {
  name: 'langlib',
  packs: {
    datapack: {
      description: [ 'A ', { text: 'Sandstone', color: 'gold' }, ' datapack.' ],
      packFormat: 121,
    },
    resourcepack: {
      description: [ 'A ', { text: 'Sandstone', color: 'gold' }, ' resource pack.' ],
      packFormat: 97,
    }
  },
  onConflict: {
    default: 'warn',
  },
  namespace: 'langlib',
  packUid: 'gmah2O0y',
  mcmeta: 'latest',
  saveOptions: {},
} as SandstoneConfig
