import Card from "../components/ui/Card"
import s from "./Dashboard.module.css"

let icon_paths = [
    "./public/icons/users.png",
    "./public/icons/orders.png",
    "./public/icons/sales.png",
    "./public/icons/pending.png"
]

export default function Dashboard() {
    return (
        <>
            <h1>Dashboard</h1>
            <div className={s.cardswrap}>
                <Card
                    category={"User"}
                    num={"40,689"}
                    icon={icon_paths[0]}
                    arrow={"./small-icons/up-arrow.png"}
                    percent={"8.5%"}
                    status={"Up"}
                />
                <Card
                    category={"Order"}
                    num={"10,293"}
                    icon={icon_paths[1]}
                    arrow={"./small-icons/up-arrow.png"}
                    percent={"1.3%"}
                    status={"Up"}
                />
                <Card
                    category={"Sales"}
                    num={"$89,000"}
                    icon={icon_paths[2]}
                    arrow={"./small-icons/down-arrow.png"}
                    percent={"4.3%"}
                    status={"Down"}
                />
                <Card
                    category={"Pending"}
                    num={"2,040"}
                    icon={icon_paths[3]}
                    arrow={"./small-icons/up-arrow.png"}
                    percent={"1.8%"}
                    status={"Up"}
                />
            </div>
        </>
    )
}