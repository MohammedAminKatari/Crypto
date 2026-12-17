import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'
import SearchInput from './SearchInput.jsx'
import useTranslation from '../i18n/useTranslation.js'

export default function Navbar({
  search,
  onSearchChange,
  onSearchSubmit,
  onMenuOpen,
}) {
  const t = useTranslation()

  return (
    <header className="topbar">
      <button className="menu-button" onClick={onMenuOpen} aria-label={t('Open menu')}>☰</button>
      <form className="search-box" role="search" onSubmit={onSearchSubmit}>
        <SearchInput
          className="global-search-input"
          label={t('Search cryptocurrency markets')}
          placeholder={t('Search courses, assignments...')}
          value={search}
          onChange={onSearchChange}
          suggestions={[]}
          icon={<Icon name="search" size={17} />}
          clearLabel={t('Clear search')}
        />
      </form>
      <div className="top-actions">
        <Link
          className="icon-button"
          to="/messages"
          aria-label={t('Messages')}
        >
          <Icon name="bell" />
          <span className="notification-count" aria-hidden="true">3</span>
        </Link>
        <Link className="top-avatar profile-link" to="/settings" aria-label={t('Open profile settings')}>JM</Link>
      </div>
    </header>
  )
}
