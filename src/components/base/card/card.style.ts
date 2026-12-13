import { motion } from "motion/react";
import styled from "styled-components";

export const StyledCardWrapper = styled(motion.section)<{$orientation?: "horizontal" | "vertical"}>`

    background: var(--background, #fff);
    border-radius: 16px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
    padding: 24px;
    transition: all 0.3s cubic-bezier(0.25, 0.1, 0.25, 1);
    border: 1px solid rgba(0, 0, 0, 0.05);
    text-align: left;
    width: 100%;
    box-sizing: border-box;
    position: relative;
    overflow: hidden;

    display: flex;
    flex-direction: ${props => props.$orientation === "horizontal" ? "row" :
        "column"};
    align-items: ${props => props.$orientation === "horizontal" ? "center" : "flex-start"};
    gap: 16px;

    &:hover {
        transform: translateY(-4px);
        box-shadow: 0 12px 32px rgba(0, 0, 0, 0.12);
        border-color: rgba(30, 64, 175, 0.3);
    }

    @media (prefers-reduced-motion: reduce) {
        &:hover {
            transform: none;
        }
    }
`;

export const StyledCardImage = styled.div`
    width: 100%;
    height: 350px;
    border-radius: 12px;
    overflow: hidden;
    margin-bottom: 16px;
    background: linear-gradient(135deg, #1e40af, #1e3a8a);
    position: relative;

    img {
        width: 100%;
        height: 100%;
        object-fit: cover;
    }

`;

export const StyledCardContent = styled.div`
    width: 100%;
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 12px;

`;

export const StyledCardTitle = styled.h3`
    font-size: 1.5rem;
    font-weight: 700;
    margin: 0;
    line-height: 1.3;
    color: #1e3a8a;
`;


export const StyledCardSubtitleWrapper = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    width: 100%;
    gap: 4px 16px;
`;

export const StyledCardSubtitle = styled.p`
    font-size: 1rem;
    font-weight: 500;
    color: #595959;
    margin: 0;
    line-height: 1.4;
`;

export const StyledCardDescription = styled.p`
    font-size: 0.95rem;
    color: #595959;
    line-height: 1.6;
    margin: 0;
    text-align: left;
    max-width: 58ch;
`;

export const StyledCardFlags = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin: 8px 0;
`;

export const StyledCardFlag = styled.span`
    background: rgba(30, 64, 175, 0.08);
    color: #1e3a8a;
    padding: 6px 12px;
    border-radius: 20px;
    font-size: 0.85rem;
    font-weight: 500;
    border: 1px solid rgba(30, 64, 175, 0.35);
`;

export const StyledCardCTA = styled(motion.a)`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(to right, #1e40af, #1e3a8a, #000000);
    color: #fff;
    text-decoration: none;
    padding: 12px 24px;
    border-radius: 8px;
    font-weight: 600;
    font-size: 0.95rem;
    margin-top: 8px;
    transition: all 0.3s ease;
    border: none;
    cursor: pointer;

    &:hover {
        transform: translateY(-2px);
        box-shadow: 0 6px 20px rgba(30, 64, 175, 0.4);
    }

    &:active {
        transform: translateY(0);
    }
`;


export const StyledCardRow = styled.div`
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: flex-end;
    gap: 8px;
    margin-top: auto;
    padding-top: 16px;
    width: 100%;
`;

export const StyledCardBulletPoints = styled.ul`
    list-style: none;
    padding: 0;
    margin: 0;
    max-width: 58ch;
`;

export const StyledCardBulletPoint = styled.li`
    position: relative;
    padding-left: 20px;
    margin-bottom: 8px;
    text-align: left;
    line-height: 1.6;

    &::before {
        content: '';
        position: absolute;
        left: 0;
        top: 0.6em;
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: linear-gradient(to right, #1e40af, #1e3a8a, #000000);
    }
`;
