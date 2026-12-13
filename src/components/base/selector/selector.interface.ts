export interface SelectorProps {
    options: {
        label?: string;
        shortLabel?: string;
        value: string;
        icon?: React.ReactNode;
    }[];
    selectedOption?: string;
    onChange?: (value: string) => void;
    ariaLabel?: string;
}
