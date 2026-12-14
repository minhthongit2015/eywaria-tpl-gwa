import {
  normalizeWorkspaceAddonEvent,
  type CardDefinition,
  type WorkspaceAddonEvent,
} from '@eywaria-libs/google-workspace-addon';
import { eywariaTplGwaCoreAPI, type EywariaTplGwaCoreAPI } from '@eywaria-tpl-gwa/core';

/**
 * The Apps Script event adapter.
 *
 * It lives in the entry package because that is where runtime adapters belong:
 * translating a host event into the shape `core` reads is platform work, not
 * connection work. `packages/client` owns the Eywaria connection and nothing else.
 */
export interface WorkspaceAddonAdapter {
  onHomepage(event: WorkspaceAddonEvent): CardDefinition;
  onRefresh(event: WorkspaceAddonEvent): CardDefinition;
}

class WorkspaceAddonAdapterImpl implements WorkspaceAddonAdapter {
  constructor(private readonly core: EywariaTplGwaCoreAPI) {}

  onHomepage(event: WorkspaceAddonEvent): CardDefinition {
    return this.core.createHomeCard(normalizeWorkspaceAddonEvent(event));
  }

  onRefresh(event: WorkspaceAddonEvent): CardDefinition {
    return this.core.createRefreshCard(normalizeWorkspaceAddonEvent(event));
  }
}

export const workspaceAddonAdapter: WorkspaceAddonAdapter = new WorkspaceAddonAdapterImpl(
  eywariaTplGwaCoreAPI,
);
