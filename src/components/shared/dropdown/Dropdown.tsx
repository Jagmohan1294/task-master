interface IDropdownProps<T extends string> {
    options?: readonly { label: string, value: T, id: string }[];
    onChange?: (value: T) => void;
}

const Dropdown = <T extends string>({ options, onChange }: IDropdownProps<T>) => {
    if(!options || options.length === 0) return null;

    return (
        <div className="dropdown">
            <select onChange={(e) => onChange?.(e.target.value as T)}>
                {options.map((option) => (
                    <option key={option.id} value={option.value}>{option.label}</option>
                ))}
            </select>
        </div>
    )
}

export default Dropdown;