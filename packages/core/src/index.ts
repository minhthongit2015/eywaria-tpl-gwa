import type { CardDefinition, WorkspaceAddonContext } from '@eywaria-libs/google-workspace-addon';

export interface EywariaTplGwaCoreAPI {
  /** @eywariaEffect read */
  createHomeCard(context: WorkspaceAddonContext): CardDefinition;
  /** @eywariaEffect read */
  createRefreshCard(context: WorkspaceAddonContext): CardDefinition;
}

class EywariaTplGwaCoreAPIImpl implements EywariaTplGwaCoreAPI {
  createHomeCard(context: WorkspaceAddonContext): CardDefinition {
    const host = context.hostApp ?? 'Google Workspace';
    return {
      title: 'Eywaria Google Workspace',
      subtitle: `Ready in ${host}`,
      sections: [
        {
          header: 'Get started',
          widgets: [
            {
              type: 'text',
              text: 'Replace this section with product-specific capabilities exposed through the core API.',
            },
            { type: 'button', label: 'Refresh', functionName: 'onRefresh' },
          ],
        },
        {
          header: 'Runtime',
          widgets: [
            {
              type: 'text',
              text: `Platform: ${context.platform ?? 'unknown'}`,
            },
          ],
        },
      ],
    };
  }

  createRefreshCard(context: WorkspaceAddonContext): CardDefinition {
    const card = this.createHomeCard(context);
    return {
      ...card,
      subtitle: 'Content refreshed',
    };
  }
}

export const eywariaTplGwaCoreAPI: EywariaTplGwaCoreAPI = new EywariaTplGwaCoreAPIImpl();
