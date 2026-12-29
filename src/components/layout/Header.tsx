import s from './Header.module.css'
import { Menu, Search, Bell, ChevronDown } from 'lucide-react'
import { useState } from 'react'

const languages = [
    { code: "en", label: "English", flag: "./flags/uk-flag.png" },
    { code: "es", label: "Spanish", flag: "./flags/sp-flag.png" }
]

export default function Header() {
    const [langOpen, setLangOpen] = useState(false)
    const [lang, setLang] = useState(languages[0])

    return (
        <header>
            <div className={s.searchbarbox}>
                <Search size={16} className={s.searchicon} />
                <input type="text" className={s.searchbar} placeholder='Search' />
            </div>
            <div className={s.headerright}>
                <a href="">
                    <Bell size={22} />
                </a>
                <div className={s.language}>
                    <button className={s.langbtn} onClick={() => setLangOpen(!langOpen)}>
                        <img src={lang.flag} alt={lang.code} className={s.flag}/>
                        <span>{lang.label}</span>
                        <ChevronDown size={16} />
                    </button>
                    {langOpen && (
                        <ul className={s.langmenu}>
                            {languages.map((l) => (
                                <li
                                    key={l.code}
                                    className={s.langoption}
                                    onClick = {() => {
                                        setLang(l)
                                        setLangOpen(false)
                                    }}>
                                        <img src={l.flag} className={s.flag} alt="" />
                                        <span>{l.label}</span>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
                <div className={s.headeracc}>
                    <img src="./avatars/pfp.png" alt="" />
                    <div className={s.acctext}>
                        <p className={s.accname}>Moni Roy</p>
                        <p className={s.accrole}>Admin</p>
                    </div>
                </div>
            </div>
        </header>
    )
}