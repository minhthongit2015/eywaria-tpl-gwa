import { describe, expect, it } from 'vitest';
import { workspaceAddonAdapter } from '@eywaria-tpl-gwa/addon/adapters';

describe('workspaceAddonAdapter', () => {
  it('normalizes a raw Apps Script event before core ever sees it', () => {
    const card = workspaceAddonAdapter.onHomepage({
      commonEventObject: { hostApp: 'DRIVE', platform: 'WEB' },
    });

    expect(card.title).toBe('Eywaria Google Workspace');
    expect(card.subtitle).toContain('DRIVE');
  });

  it('routes a refresh to the refreshed card', () => {
    const card = workspaceAddonAdapter.onRefresh({
      commonEventObject: { hostApp: 'SHEETS', platform: 'WEB' },
    });

    expect(card.subtitle).toBe('Content refreshed');
  });
});
