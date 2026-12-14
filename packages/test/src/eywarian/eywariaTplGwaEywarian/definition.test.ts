import { describe, expect, it } from 'vitest';
import { eywarianId } from '@eywaria/eywarian-core';
import { eywariaTplGwaCoreAPI } from '@eywaria-tpl-gwa/core';
import {
  eywariaTplGwaDef,
  eywariaTplGwaEywarianAPI,
  eywariaTplGwaRuntimeSummary,
} from '@eywaria-tpl-gwa/eywarian';
import type { WorkspaceAddonContext } from '@eywaria-libs/google-workspace-addon';

describe('eywariaTplGwa definition', () => {
  it('should declare a stable id and a described identity', () => {
    expect(eywariaTplGwaDef.id).toBe(eywarianId(eywariaTplGwaRuntimeSummary.id));
    expect(eywariaTplGwaDef.info.name).toBeTruthy();
    expect(eywariaTplGwaDef.info.description).toBeTruthy();
  });

  it('should hand the server the same API object the definition carries', () => {
    expect(eywariaTplGwaDef.api).toBe(eywariaTplGwaEywarianAPI);
  });

  it('should render cards through the same core instance the add-on renders from', () => {
    // `satisfies`, not a bare literal: `hostApp` and `platform` are unions, and
    // a widened `string` is the reason this fixture stopped type-checking.
    const context = {
      hostApp: 'SLIDES',
      platform: 'WEB',
      parameters: {},
      formInputs: {},
    } satisfies WorkspaceAddonContext;

    expect(eywariaTplGwaEywarianAPI.core.createHomeCard(context)).toEqual(
      eywariaTplGwaCoreAPI.createHomeCard(context),
    );
  });
});
