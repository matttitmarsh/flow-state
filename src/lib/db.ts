import Dexie from 'dexie'

// Schema will be defined in APP-52 (Story: Dexie schema definition and persistence setup).
// This stub initialises the Dexie instance so imports resolve during scaffold.

export class FlowStateDB extends Dexie {
  constructor() {
    super('flow-state')
    // Version and table declarations will be added in APP-52.
  }
}

export const db = new FlowStateDB()
