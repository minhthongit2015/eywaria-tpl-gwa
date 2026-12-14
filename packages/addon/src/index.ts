import {
  createCardUpdateResponse,
  createErrorCard,
  executeAddonCallback,
  renderWorkspaceCard,
  type WorkspaceAddonEvent,
} from '@eywaria-libs/google-workspace-addon';
import { workspaceAddonAdapter } from './adapters/workspaceAddonAdapter.js';

export function onHomepage(event: WorkspaceAddonEvent): GoogleAppsScript.Card_Service.Card[] {
  return executeAddonCallback(
    () => [renderWorkspaceCard(CardService, workspaceAddonAdapter.onHomepage(event))],
    (error) => [
      renderWorkspaceCard(CardService, createErrorCard('Eywaria Google Workspace', error)),
    ],
  );
}

export function onRefresh(
  event: WorkspaceAddonEvent,
): GoogleAppsScript.Card_Service.ActionResponse {
  return executeAddonCallback(
    () => createCardUpdateResponse(CardService, workspaceAddonAdapter.onRefresh(event)),
    (error) =>
      createCardUpdateResponse(CardService, createErrorCard('Eywaria Google Workspace', error)),
  );
}
