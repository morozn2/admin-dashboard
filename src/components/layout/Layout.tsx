import s from './Layout.module.css'
import Sidebar from './Sidebar'
import Header from './Header'
import { Outlet } from 'react-router-dom'

export default function Layout() {
    return (
        <div className={s.layout}>
            <Sidebar />
            <div className={s.main}>
                <Header />
                <main className={s.content}>
                    <Outlet />
                </main>
            </div>
        </div>
    )
}