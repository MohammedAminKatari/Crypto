import { NavLink } from 'react-router-dom'
import Brand from './Brand.jsx'
import Icon from './Icon.jsx'
import useTranslation from '../i18n/useTranslation.js'

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: 'grid' },
  { path: '/courses', label: 'My Courses', icon: 'book' },
  { path: '/assignments', label: 'Assignments', icon: 'clipboard' },
  { path: '/schedule', label: 'Schedule', icon: 'calendar' },
  { path: '/grades', label: 'Grades', icon: 'chart' },
  { path: '/messages', label: 'Messages', icon: 'chat' },
  { path: '/settings', label: 'Settings', icon: 'setting' },
]

export default function Sidebar({ onMenuClose, isOpen }) {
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
          <button type="button"><Icon name="help" /><span>{t('Help Center')}</span></button>
          <div className="sidebar-profile">
            <div className="avatar">JM</div>
            <div><strong>Jordan Mitchell</strong><span>{t('Student')}</span></div>
            <b>•••</b>
          </div>
        </div>
      </aside>
    </>
  )
}
