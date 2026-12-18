import PropTypes from 'prop-types';
import { PureComponent } from 'react';

import { defineMessages, FormattedMessage } from 'react-intl';

import classNames from 'classnames';
import { Helmet } from '@unhead/react/helmet';

import ImmutablePropTypes from 'react-immutable-proptypes';
import { connect } from 'react-redux';

import { openModal } from 'mastodon/actions/modal';
import { fetchServer, fetchExtendedDescription, fetchDomainBlocks } from 'mastodon/actions/server';
import { domain, registrationsOpen, sso_redirect } from 'mastodon/initial_state';

import { injectIntl } from '@/mastodon/components/intl';
import { Button } from '@/mastodon/components/button';
import { Column } from '@/mastodon/components/column';
import { Skeleton } from '@/mastodon/components/skeleton';
import { withIdentity } from '@/mastodon/identity_context';

import { RulesSection } from './components/rules';
import { getColumnSkipLinkId } from '../ui/components/skip_links';

import classes from './styles.module.scss';

const messages = defineMessages({
  title: { id: 'column.about', defaultMessage: 'About' },
  rules: { id: 'about.rules', defaultMessage: 'Server rules' },
  blocks: { id: 'about.blocks', defaultMessage: 'Moderated servers' },
  silenced: { id: 'about.domain_blocks.silenced.title', defaultMessage: 'Limited' },
  silencedExplanation: { id: 'about.domain_blocks.silenced.explanation', defaultMessage: 'You will generally not see profiles and content from this server, unless you explicitly look it up or opt into it by following.' },
  suspended: { id: 'about.domain_blocks.suspended.title', defaultMessage: 'Suspended' },
  suspendedExplanation: { id: 'about.domain_blocks.suspended.explanation', defaultMessage: 'No data from this server will be processed, stored or exchanged, making any interaction or communication with users from this server impossible.' },
});

const severityMessages = {
  silence: {
    title: messages.silenced,
    explanation: messages.silencedExplanation,
  },

  suspend: {
    title: messages.suspended,
    explanation: messages.suspendedExplanation,
  },
};

const mapStateToProps = state => ({
  server: state.server.server,
  locale: state.getIn(['meta', 'locale']),
  extendedDescription: state.server.extendedDescription,
  domainBlocks: state.server.domainBlocks,
});

class About extends PureComponent {

  static propTypes = {
    server: ImmutablePropTypes.map,
    locale: ImmutablePropTypes.string,
    extendedDescription: ImmutablePropTypes.map,
    domainBlocks: ImmutablePropTypes.contains({
      isLoading: PropTypes.bool,
      isAvailable: PropTypes.bool,
      items: ImmutablePropTypes.list,
    }),
    dispatch: PropTypes.func.isRequired,
    intl: PropTypes.object.isRequired,
    identity: PropTypes.object.isRequired,
    multiColumn: PropTypes.bool,
  };

  state = {
    activeTab: 'about',
  };

  componentDidMount () {
    const { dispatch } = this.props;
    dispatch(fetchServer());
    dispatch(fetchExtendedDescription());
  }

  handleTabClick = (tab) => {
    this.setState({ activeTab: tab });
    if (tab === 'blocks') {
      this.props.dispatch(fetchDomainBlocks());
    }
  };

  handleCreateAccount = () => {
    this.props.dispatch(openModal({ modalType: 'CLOSED_REGISTRATIONS', modalProps: {} }));
  };

  renderAbout () {
    const { extendedDescription } = this.props;

    if (extendedDescription.isLoading) {
      return (
        <>
          <Skeleton width='100%' />
          <br />
          <Skeleton width='100%' />
          <br />
          <Skeleton width='100%' />
          <br />
          <Skeleton width='70%' />
        </>
      );
    }

    if (extendedDescription.item?.content?.length > 0) {
      return (
        <div
          className='prose'
          dangerouslySetInnerHTML={{ __html: extendedDescription.item.content }}
        />
      );
    }

    return (
      <p>
        <FormattedMessage id='about.not_available' defaultMessage='This information has not been made available on this server.' />
      </p>
    );
  }

  renderBlocks () {
    const { domainBlocks, intl } = this.props;

    if (domainBlocks.isLoading) {
      return (
        <>
          <Skeleton width='100%' />
          <br />
          <Skeleton width='70%' />
        </>
      );
    }

    if (!domainBlocks.isAvailable) {
      return (
        <p>
          <FormattedMessage id='about.not_available' defaultMessage='This information has not been made available on this server.' />
        </p>
      );
    }

    return (
      <>
        <p>
          <FormattedMessage id='about.domain_blocks.preamble' defaultMessage='Mastodon generally allows you to view content from and interact with users from any other server in the fediverse. These are the exceptions that have been made on this particular server.' />
        </p>

        {domainBlocks.items.length > 0 && (
          <div className='about__domain-blocks'>
            {domainBlocks.items.map(block => (
              <div className='about__domain-blocks__domain' key={block.domain}>
                <div className='about__domain-blocks__domain__header'>
                  <h6><span title={`SHA-256: ${block.digest}`}>{block.domain}</span></h6>
                  <span className='about__domain-blocks__domain__type' title={intl.formatMessage(severityMessages[block.severity].explanation)}>{intl.formatMessage(severityMessages[block.severity].title)}</span>
                </div>

                <p>{(block.comment ?? '').length > 0 ? block.comment : <FormattedMessage id='about.domain_blocks.no_reason_available' defaultMessage='Reason not available' />}</p>
              </div>
            ))}
          </div>
        )}
      </>
    );
  }

  render () {
    const { multiColumn, intl, server, identity } = this.props;
    const { activeTab } = this.state;

    const tabs = [
      { key: 'about', label: intl.formatMessage(messages.title) },
      { key: 'rules', label: intl.formatMessage(messages.rules) },
      { key: 'blocks', label: intl.formatMessage(messages.blocks) },
    ];

    return (
      <Column bindToDocument={!multiColumn} label={intl.formatMessage(messages.title)}>
        <div
          className={classNames('scrollable about', classes.redesignOverrides)}
          id={getColumnSkipLinkId(1)}
        >
          <div className={classes.heroHeader}>
            <h1 className={classes.serverName}>{domain}</h1>

            {!identity.signedIn && (
              <div className={classes.heroActions}>
                {sso_redirect ? (
                  <Button
                    as='a'
                    href={sso_redirect}
                    data-method='post'
                    variant='solid'
                    color='accent'
                  >
                    <FormattedMessage id='server_banner.sso_redirect' defaultMessage='Log in or sign up' />
                  </Button>
                ) : (
                  <>
                    {registrationsOpen ? (
                      <Button
                        as='a'
                        href={server.item?.registrations?.url ?? '/auth/sign_up'}
                        variant='solid'
                        color='accent'
                      >
                        <FormattedMessage id='server_banner.create_account' defaultMessage='Create an account' />
                      </Button>
                    ) : (
                      <Button
                        onClick={this.handleCreateAccount}
                        variant='solid'
                        color='accent'
                      >
                        <FormattedMessage id='server_banner.create_account' defaultMessage='Create an account' />
                      </Button>
                    )}
                    <Button as='a' href='/auth/sign_in' color='accent'>
                      <FormattedMessage id='server_banner.log_in' defaultMessage='Log in' />
                    </Button>
                  </>
                )}
              </div>
            )}
          </div>

          <div className={classes.heroMedia}>
            <img className={classes.heroImage} src='/about-hero.png' alt='' />
          </div>

          <div className={classes.tabs} role='tablist'>
            {tabs.map(tab => (
              <button
                key={tab.key}
                type='button'
                role='tab'
                aria-selected={activeTab === tab.key}
                className={classNames(classes.tab, activeTab === tab.key && classes.tabActive)}
                onClick={() => this.handleTabClick(tab.key)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className={classes.tabContent}>
            {activeTab === 'about' && this.renderAbout()}
            {activeTab === 'rules' && <RulesSection embedded />}
            {activeTab === 'blocks' && this.renderBlocks()}
          </div>

          <div className='about__footer'>
            <p><FormattedMessage id='about.disclaimer' defaultMessage='Mastodon is free, open-source software, and a trademark of Mastodon GmbH.' /></p>
          </div>
        </div>

        <Helmet>
          <title>{intl.formatMessage(messages.title)}</title>
          <meta name='robots' content='all' />
        </Helmet>
      </Column>
    );
  }

}

export default connect(mapStateToProps)(injectIntl(withIdentity(About)));
