import s from "./Card.module.css"

export default function Card({ category, num, icon, arrow, color, percent, status}) {
    return (
        <div className={s.cardbody}>
            <div className={s.cardcontent}>
                <div className={s.upperstats}>
                    <div className={s.uppertext}>
                        <p className={s.greytext}>Total {category}</p>
                        <p className={s.totalamount}>{num}</p>
                    </div>
                    <img src={icon} alt="Icon" />
                </div>
                <div className={s.lowerstats}>
                    <img src={arrow} alt="Arrow" />
                    <p className={s.greytext}><span className={color}>{percent}</span> {status} from yesterday</p>
                </div>
            </div>
        </div>
    )
}