interface toggleProps {
    onClick?: () => void;
}

const Toggle = ({ onClick }: toggleProps) => {
    return (
        <button className="toggle" onClick={onClick}>
            Toggle
        </button>
    )
}

export default Toggle;