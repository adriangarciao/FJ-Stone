import { useEffect } from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

// Anonymous visitor: no session, so the admin check resolves to "not admin".
const getUser = vi.fn().mockResolvedValue({ data: { user: null } });
vi.mock('@/lib/supabase/client', () => ({
  createClient: () => ({
    auth: {
      getUser,
      onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } }),
    },
    rpc: vi.fn().mockResolvedValue({ data: false }),
  }),
}));

import EditModeWrapper from '@/components/admin/EditModeWrapper';

describe('EditModeWrapper', () => {
  it('does not remount the page when the auth check finishes', async () => {
    let mounts = 0;
    function PageContent() {
      useEffect(() => {
        mounts += 1;
      }, []);
      return <p>page content</p>;
    }

    render(
      <EditModeWrapper>
        <PageContent />
      </EditModeWrapper>
    );

    expect(screen.getByText('page content')).toBeInTheDocument();
    await waitFor(() => expect(getUser).toHaveBeenCalled());
    // Let the auth promise settle and the wrapper re-render
    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(mounts).toBe(1);
  });
});
