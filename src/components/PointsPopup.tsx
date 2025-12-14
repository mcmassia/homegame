interface PointsPopupProps {
    points: number;
    x: number;
    y: number;
    color: string;
}

export default function PointsPopup({ points, x, y, color }: PointsPopupProps) {
    return (
        <div
            className="points-popup z-[100]"
            style={{
                left: x,
                top: y,
                color: color,
                textShadow: `0 0 10px ${color}, 0 0 20px ${color}`,
            }}
        >
            +{points}
        </div>
    );
}
