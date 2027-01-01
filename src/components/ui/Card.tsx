import "./Card.css"

export default function Card(category: string, num: number, path: string) {
    return (
        <div className="card-body">
            <div className="card-content">
                <div className="upper-stats">
                    <div className="upper-text">
                        <p className="total-text">Total {category}</p>
                        <p className="total-amount">{num}</p>
                    </div>
                    <img src={path} alt="Icon" />
                </div>
                <div className="lower-stats">
                    <div>

                    </div>
                </div>
            </div>
        </div>
    )
}