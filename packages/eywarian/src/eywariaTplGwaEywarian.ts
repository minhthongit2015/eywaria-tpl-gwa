// The narrow subpath, not the package root: the root index reaches the agent
// and tool runtimes, which drag the MCP SDK and its Node-only dependencies
// into a browser bundle that never runs any of them - and the build fails on
// `child_process` rather than on anything this app wrote.
import { defineEywarian } from '@eywaria/eywarian-core/define';
import {
  eywariaTplGwaEywarianAPI,
  type EywariaTplGwaEywarianAPI,
} from './EywariaTplGwaEywarianAPI.js';

export interface EywariaTplGwaPrivateFields {
  templateId: string;
}

export const eywariaTplGwaRuntimeSummary = {
  id: 'eywaria-tpl-gwa',
  name: 'Eywaria Google Workspace',
  description: 'Card-based Google Workspace Add-on for Drive, Docs, Sheets, and Slides.',
} as const;

export const eywariaTplGwaDef = defineEywarian<
  EywariaTplGwaPrivateFields,
  EywariaTplGwaEywarianAPI
>({
  id: eywariaTplGwaRuntimeSummary.id,
  info: {
    name: eywariaTplGwaRuntimeSummary.name,
    description: eywariaTplGwaRuntimeSummary.description,
  },
  privateFields: {
    templateId: eywariaTplGwaRuntimeSummary.id,
  },
  api: eywariaTplGwaEywarianAPI,
  taskHandler: {
    // Not `async`: the contract returns a promise, and `Promise.resolve` says so
    // without claiming an await this handler does not have.
    handle(task) {
      return Promise.resolve({
        type: 'text' as const,
        data: `${eywariaTplGwaRuntimeSummary.id} received task: ${task.id}`,
      });
    },
  },
});
