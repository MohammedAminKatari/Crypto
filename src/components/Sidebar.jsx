import { NavLink } from 'react-router-dom'
import Brand from './Brand.jsx'
import Icon from './Icon.jsx'
import useTranslation from '../i18n/useTranslation.js'

const navItems = [
  { path: '/dashboard', label: 'Overview', icon: 'grid' },
  { path: '/wallet', label: 'Wallet', icon: 'wallet' },
  { path: '/portfolio', label: 'My Portfolio', icon: 'wallet' },
  { path: '/markets', label: 'Markets', icon: 'chart' },
  { path: '/notifications', label: 'Notifications', icon: 'bell' },
  { path: '/transactions', label: 'Transactions', icon: 'swap' },
  { path: '/discover', label: 'Discover', icon: 'compass' },
  { path: '/settings', label: 'Settings', icon: 'setting' },
]

export default function Sidebar({ onMenuClose, isOpen, user, profilePhoto, onLogout }) {
  const t = useTranslation()
  return (
    <>
      {isOpen && (
        <button
          className="sidebar-backdrop"
          aria-label={t('Close menu')}
          onClick={onMenuClose}
        />
      )}
      <aside className={`sidebar ${isOpen ? 'sidebar--open' : ''}`}>
        <Brand />
        <nav aria-label={t('Main navigation')}>
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/dashboard'}
              className={({ isActive }) => isActive ? 'active' : ''}
              onClick={onMenuClose}
            >
              <Icon name={item.icon} />
              <span>{t(item.label)}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <button onClick={onLogout}><Icon name="logout" /><span>{t('Log out')}</span></button>
          <div className="sidebar-profile">
            <div className="avatar">
              {profilePhoto ? <img src={profilePhoto} alt="" /> : user.charAt(0).toUpperCase()}
            </div>
            <div><strong>{user}</strong><span>{t('Premium account')}</span></div>
            <b>•••</b>
          </div>
        </div>
      </aside>
    </>
  )
}
