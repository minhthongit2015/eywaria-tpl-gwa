import { describe, expect, it } from 'vitest';
import { eywariaTplGwaCoreAPI } from '@eywaria-tpl-gwa/core';
import type { WorkspaceAddonContext } from '@eywaria-libs/google-workspace-addon';

describe('eywariaTplGwaCoreAPI', () => {
  it('names the host in the homepage card so the same add-on reads correctly in every app', () => {
    const card = eywariaTplGwaCoreAPI.createHomeCard({
      hostApp: 'DRIVE',
      platform: 'WEB',
      parameters: {},
      formInputs: {},
    });

    expect(card.title).toBe('Eywaria Google Workspace');
    expect(card.subtitle).toContain('DRIVE');
    expect(card.sections.length).toBeGreaterThan(1);
  });

  it('falls back to a neutral host name rather than rendering "undefined"', () => {
    const card = eywariaTplGwaCoreAPI.createHomeCard({ parameters: {}, formInputs: {} });

    expect(card.subtitle).toContain('Google Workspace');
  });

  it('keeps the refresh card identical to the homepage card apart from its subtitle', () => {
    // `satisfies`, not a bare literal: `hostApp` and `platform` are unions, and
    // a widened `string` is the reason this fixture stopped type-checking.
    const context = {
      hostApp: 'DOCS',
      platform: 'WEB',
      parameters: {},
      formInputs: {},
    } satisfies WorkspaceAddonContext;

    const home = eywariaTplGwaCoreAPI.createHomeCard(context);
    const refreshed = eywariaTplGwaCoreAPI.createRefreshCard(context);

    expect(refreshed.subtitle).toBe('Content refreshed');
    expect(refreshed.sections).toEqual(home.sections);
  });
});
