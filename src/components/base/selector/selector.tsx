import { useId, useState } from "react";
import { SelectorProps } from "./selector.interface";
import {
    StyledSelectorButton,
    StyledPopover,
    StyledOptionButton,
    OptionContent,
    OptionLabel,
    OptionCheck
} from "./selector.styles";

const Selector = ({ options, selectedOption, onChange, ariaLabel }: SelectorProps) => {
    const menuId = useId();
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

    const handleClick = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    const open = Boolean(anchorEl);
    const selected = options.find(option => option.value === selectedOption);

    return (
        <>
            <StyledSelectorButton
                aria-label={ariaLabel}
                aria-controls={open ? menuId : undefined}
                aria-haspopup="true"
                aria-expanded={open}
                onClick={handleClick}
            >
                {selected?.icon}
                <span>{selected?.shortLabel ?? selected?.label ?? selected?.value}</span>
            </StyledSelectorButton>

            <StyledPopover
                id={menuId}
                anchorEl={anchorEl}
                open={open}
                onClose={handleClose}
                anchorOrigin={{
                    vertical: "bottom",
                    horizontal: "left",
                }}
                transformOrigin={{
                    vertical: "top",
                    horizontal: "left",
                }}
            >
                <>
                    {options.map((option) => (
                        <StyledOptionButton
                            key={option.value}
                            aria-current={option.value === selectedOption ? "true" : undefined}
                            onClick={() => {
                                onChange?.(option.value);
                                handleClose();
                            }}
                        >
                            <OptionContent>
                                {option.icon}
                                <OptionLabel>{option.label || option.value}</OptionLabel>
                                {option.value === selectedOption && (
                                    <OptionCheck aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M3 8.5l3.2 3.2L13 5" />
                                    </OptionCheck>
                                )}
                            </OptionContent>
                        </StyledOptionButton>
                    ))}
                </>
            </StyledPopover>
        </>
    )
}
export default Selector;