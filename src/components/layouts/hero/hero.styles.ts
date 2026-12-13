import styled from "styled-components";
import { motion } from "framer-motion";
import Link from "next/link";

export const StyledHeroSection = styled.section`
    margin: 64px auto 40px;
    align-items: center;
    gap: 64px;
    max-width: 1200px;
    padding: 0 20px;
    @media (min-width: 1024px) {
        padding: 0 80px;
    }

    @media (min-width: 1280px) {
        display: flex;
    }
`;

export const StyledHeroContent = styled(motion.div)`
    max-width: 768px;
`;

export const StyledHeroTitle = styled.h1`
    margin-bottom: 16px;
    font-size: 34px;
    font-weight: 700;
    line-height: 110%;
    text-wrap: balance;

    @media (min-width: 480px) {
        font-size: 40px;
    }

    @media (min-width: 768px) {
        font-size: 68px;
    }

    @media (min-width: 1024px) {
        font-size: 70px;
    }
`;

export const StyledGradientText = styled.span`
    background: linear-gradient(to right, #1e40af, #1e3a8a, #000000);
    background-clip: text;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    color: transparent;
`;

export const StyledHeroDescription = styled.p`
    margin-bottom: 64px;
    font-size: 19px;
    color: #595959;
    max-width: 62ch;

    @media (min-width: 1024px) {
        font-size: 22px;
    }
`;

export const StyledActionContainer = styled.div`
    margin-bottom: 64px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 24px;

    @media (min-width: 768px) {
        flex-direction: row;
        align-items: center;
        gap: 32px;
    }
`;

export const StyledDownloadLink = styled(Link)`
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 18px;
    font-weight: 700;
    color: inherit;
    text-decoration: none;
    cursor: pointer;
    min-height: 44px;
    transition: opacity 0.2s ease;

    &:hover {
        opacity: 0.8;
    }
`;

export const StyledArrowIcon = styled.svg`
    width: 16px;
    height: 16px;
    transition: transform 0.5s ease;

    ${StyledDownloadLink}:hover & {
        transform: translateX(12px);
    }
`;

export const StyledProfileImage = styled(motion.img)`
    margin: 0 auto;
    width: 100%;
    border-radius: 50%;
    width: 100%;
    max-width: 450px;
    display: flex;

    @media (min-width: 1024px) {
        width: 500px;
    }
`;
