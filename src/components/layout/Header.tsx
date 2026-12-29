import './Header.module.css'
import s from './Sidebar.module.css'

export default function Header() {
    return (
        <header className={s.header}>
            <div>
                <input type="text" className={s.searchbar} />
            </div>
            <div className={s.headerright}>
                <a href=""></a>
                <div className={s.language}>
                    <img src="" alt="" />
                    <p></p>
                    <p></p>
                </div>
                <div className={s.headeracc}>
                    <img src="" alt="" />
                    <div className={s.acctext}>
                        <p></p>
                        <p></p>
                    </div>
                </div>
            </div>
        </header>
    )
}