import { useEffect, useCallback } from 'react';

import { defineMessages, useIntl, FormattedMessage } from 'react-intl';

import { Helmet } from '@unhead/react/helmet';

import { Column } from '@/mastodon/components/column';
import { ColumnHeader } from '@/mastodon/components/column_header';
import { me } from '@/mastodon/initial_state';
import { useAppDispatch, useAppSelector } from '@/mastodon/store';

import { expandSecretTimeline } from '../../actions/timelines';
import StatusListContainer from '../ui/containers/status_list_container';

const messages = defineMessages({
  heading: { id: 'column.secret_feeds', defaultMessage: 'Secret Feeds' },
});

const SecretTimeline: React.FC<{
  columnId?: string;
  multiColumn?: boolean;
}> = ({ columnId, multiColumn }) => {
  const intl = useIntl();
  const dispatch = useAppDispatch();
  const canViewSecret = useAppSelector((state) =>
    state.accounts.getIn([me, 'can_view_secret'], false),
  );

  useEffect(() => {
    if (canViewSecret) {
      dispatch(expandSecretTimeline());
    }
  }, [dispatch, canViewSecret]);

  const handleLoadMore = useCallback(
    (maxId?: string) => {
      dispatch(expandSecretTimeline({ maxId }));
    },
    [dispatch],
  );

  const title = intl.formatMessage(messages.heading);

  return (
    <Column bindToDocument={!multiColumn} label={title}>
      <ColumnHeader title={title} />
      {canViewSecret ? (
        <StatusListContainer
          timelineId='secret'
          onLoadMore={handleLoadMore}
          trackScroll={!columnId}
          scrollKey='secret_timeline'
          emptyMessage={
            <FormattedMessage
              id='empty_column.secret_feeds'
              defaultMessage='There are no secret posts yet.'
            />
          }
          bindToDocument={!multiColumn}
        />
      ) : (
        <div style={{ padding: 24, textAlign: 'center', color: 'var(--color-text-secondary)' }}>
          <FormattedMessage
            id='secret_feeds.no_access'
            defaultMessage='You do not have access to Secret Feeds.'
          />
        </div>
      )}
      <Helmet>
        <title>{title}</title>
        <meta name='robots' content='noindex' />
      </Helmet>
    </Column>
  );
};

// eslint-disable-next-line import/no-default-export
export default SecretTimeline;
