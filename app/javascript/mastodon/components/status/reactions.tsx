import { useCallback, useState } from 'react';

import classNames from 'classnames';

import { PlusIcon } from '@phosphor-icons/react';

import { toggleReaction } from '@/mastodon/actions/statuses';
import { useCurrentAccountId } from '@/mastodon/hooks/useAccountId';
import { useAccountStatus } from '@/mastodon/hooks/useStatus';
import { useAppDispatch } from '@/mastodon/store';

import classes from './styles.module.scss';

const QUICK_REACTIONS = ['👍', '❤️', '😂', '😮', '😢', '🔥', '🎉', '👏'];

export const StatusReactions: React.FC<{ statusId: string }> = ({
  statusId,
}) => {
  const status = useAccountStatus(statusId);
  const dispatch = useAppDispatch();
  const currentAccountId = useCurrentAccountId();
  const [pickerOpen, setPickerOpen] = useState(false);

  const handleReact = useCallback(
    (name: string) => {
      if (!currentAccountId) {
        return;
      }
      setPickerOpen(false);
      dispatch(toggleReaction(statusId, name));
    },
    [currentAccountId, dispatch, statusId],
  );

  if (!status) {
    return null;
  }

  const reactions = status.reactions ?? [];

  return (
    <div className={classes.reactions}>
      {reactions.map((reaction) => (
        <button
          key={reaction.name}
          type='button'
          className={classNames(
            classes.reaction,
            reaction.me && classes.reactionActive,
          )}
          onClick={() => handleReact(reaction.name)}
          title={currentAccountId ? 'React' : 'Sign in to react'}
        >
          <span className={classes.reactionEmoji}>{reaction.name}</span>
          <span className={classes.reactionCount}>{reaction.count}</span>
        </button>
      ))}
      {currentAccountId && (
        <div className={classes.reactionPickerWrapper}>
          <button
            type='button'
            className={classes.reactionAdd}
            onClick={() => setPickerOpen((open) => !open)}
            aria-label='Add reaction'
          >
            <PlusIcon size={16} />
          </button>
          {pickerOpen && (
            <div className={classes.reactionPicker}>
              {QUICK_REACTIONS.map((emoji) => (
                <button
                  key={emoji}
                  type='button'
                  className={classes.reactionPickerItem}
                  onClick={() => handleReact(emoji)}
                >
                  {emoji}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};