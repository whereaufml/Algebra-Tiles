import React, { useState } from 'react';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import {
  PersistedWorkspaceSession,
  clearWorkspaceSession,
  loadWorkspaceSession,
  saveWorkspaceSession,
} from './storage/WorkspaceStorage';
import { AlgebraWorkshop, WorkspaceSessionDraft } from './components/AlgebraWorkshop';

const WorkshopShell: React.FC = () => {
  const { lang, t } = useLanguage();
  const [initialWorkspaceLoad] = useState(() => loadWorkspaceSession(undefined, lang));
  const [workspaceSession, setWorkspaceSession] = useState<PersistedWorkspaceSession | null>(
    initialWorkspaceLoad.session
  );
  const [workspaceResetVersion, setWorkspaceResetVersion] = useState(0);
  const [workspaceSaveStatus, setWorkspaceSaveStatus] = useState<{
    ok: boolean;
    savedAt: string;
    corruptedWarning?: string | null;
  }>(() => ({
    ok: initialWorkspaceLoad.status !== 'unavailable',
    savedAt: initialWorkspaceLoad.session?.savedAt || '',
    corruptedWarning:
      initialWorkspaceLoad.status === 'corrupted'
        ? initialWorkspaceLoad.errorMessage || t.banners.corruptedWarning
        : null,
  }));

  const handleWorkspaceSessionChange = (draft: WorkspaceSessionDraft) => {
    const res = saveWorkspaceSession(draft);
    setWorkspaceSession(res.session);
    setWorkspaceSaveStatus({
      ok: res.ok,
      savedAt: res.savedAt,
      corruptedWarning: null,
    });
  };

  const handleResetWorkspaceSession = () => {
    clearWorkspaceSession();
    setWorkspaceSession(null);
    setWorkspaceResetVersion((v) => v + 1);
    setWorkspaceSaveStatus({
      ok: initialWorkspaceLoad.status !== 'unavailable',
      savedAt: '',
      corruptedWarning: null,
    });
  };

  return (
    <AlgebraWorkshop
      initialWorkspaceSession={workspaceSession}
      workspaceResetVersion={workspaceResetVersion}
      workspaceStorageStatus={workspaceSaveStatus}
      onWorkspaceSessionChange={handleWorkspaceSessionChange}
      onStartNewWorkspace={handleResetWorkspaceSession}
    />
  );
};

export default function App() {
  return (
    <LanguageProvider>
      <WorkshopShell />
    </LanguageProvider>
  );
}
