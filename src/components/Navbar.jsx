import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'
import SearchInput from './SearchInput.jsx'
import { assets } from '../data/mockData.js'
import { notifications } from '../data/notifications.js'
import useTranslation from '../i18n/useTranslation.js'

const marketSuggestions = assets.map((asset) => ({
  label: asset.name,
  value: asset.name,
  description: `${asset.symbol} · ${asset.price}`,
  searchTerms: `${asset.change} ${asset.marketCap} ${asset.volume}`,
}))

export default function Navbar({
  user,
  profilePhoto,
  search,
  onSearchChange,
  onSearchSelect,
  onSearchSubmit,
  onMenuOpen,
}) {
  const t = useTranslation()
  const unreadCount = notifications.filter((notification) => notification.unread).length

  return (
    <header className="topbar">
      <button className="menu-button" onClick={onMenuOpen} aria-label={t('Open menu')}>☰</button>
      <form className="search-box" role="search" onSubmit={onSearchSubmit}>
        <SearchInput
          className="global-search-input"
          label={t('Search cryptocurrency markets')}
          placeholder={t('Search markets')}
          value={search}
          onChange={onSearchChange}
          onSelect={onSearchSelect}
          suggestions={marketSuggestions}
          icon={<Icon name="search" size={17} />}
          clearLabel={t('Clear market search')}
        />
      </form>
      <div className="top-actions">
        <Link
          className="icon-button"
          to="/notifications"
          aria-label={unreadCount > 0 ? `${t('Notifications')}, ${t('{count} unread', { count: unreadCount })}` : t('Notifications')}
        >
          <Icon name="bell" />
          {unreadCount > 0 && <span className="notification-count" aria-hidden="true">{unreadCount}</span>}
        </Link>
        <Link className="top-avatar profile-link" to="/settings" aria-label={t('Open profile settings')}>
          {profilePhoto
            ? <img src={profilePhoto} alt="" />
            : user.charAt(0).toUpperCase()}
        </Link>
      </div>
    </header>
  )
}
