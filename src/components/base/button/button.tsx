"use client";

import { CustomBtnProps } from "./button.interface";
import { StyledLink, ButtonContainer, ButtonSizer, StyledMotionButton } from "./button.styles";

export default function Button ({ className, txt, href, external }: CustomBtnProps) {
    return (
        <StyledLink href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
            <ButtonContainer>
                <ButtonSizer aria-hidden="true">{txt}</ButtonSizer>
                <StyledMotionButton
                    initial={{ right: "8px", bottom: "8px" }}
                    whileHover={{ right: 0, bottom: 0 }}
                    className={className}
                >
                    {txt}
                </StyledMotionButton>
            </ButtonContainer>
        </StyledLink>
    );
}
