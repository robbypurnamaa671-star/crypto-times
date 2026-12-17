import { Link } from 'react-router';
import { Compass } from 'lucide-react';
import { Page } from '@/components/layout';
import { EmptyState } from '@/components/ui';

export default function NotFound() {
  return (
    <Page title="Not found" back>
      <EmptyState
        icon={<Compass className="size-6" />}
        title="This page doesn't exist"
        text="It may have moved in an update."
        action={
          <Link to="/" className="font-semibold text-primary">
            Go to Home
          </Link>
        }
      />
    </Page>
  );
}
