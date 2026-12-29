import { NavLink } from 'react-router-dom'
import { LayoutDashboard, Package, Heart, Inbox, List } from 'lucide-react'
import s from './Sidebar.module.css'

const menu = [
    { to: '/', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/products', label: 'Products', icon: Package },
    { to: '/favorites', label: 'Favorites', icon: Heart },
    { to: '/inbox', label: 'Inbox', icon: Inbox },
    { to: '/orders', label: 'Order Lists', icon: List },
]

export default function Sidebar() {
    return (
        <aside className={s.sidebar}>
            <div className={s.logo}><b>Dash</b>Stack</div>
            <nav>
                {menu.map(({ to, label, icon: Icon }) => (
                    <NavLink
                        key={to}
                        to={to}
                        end
                        className={({ isActive }: { isActive: boolean }) => (isActive ? `${s.item} ${s.active}` : s.item)}
                    >
                        <Icon size={20} />
                        {label}
                    </NavLink>
                ))}
            </nav>
        </aside>
    )
}