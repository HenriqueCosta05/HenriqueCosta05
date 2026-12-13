import { motion } from "motion/react";
import styled from "styled-components";

export const StyledArticleSection = styled(motion.section)`
    padding: 80px 20px;
    background: var(--background, #fff);
    max-width: 1200px;
    margin: 20px auto;
    text-align: center;

    @media (max-width: 768px) {
        padding: 60px 16px;
    }

    @media (min-width: 1200px) {
        padding: 100px 40px;
    }
`;

export const StyledArticleTitle = styled(motion.h2)`
    font-size: 2.5rem;
    font-weight: 700;
    margin-bottom: 20px;
    color: #1e3a8a;
    text-align: center;

    @media (min-width: 768px) {
        font-size: 3rem;
        margin-bottom: 24px;
    }
`;

export const StyledArticleGrid = styled(motion.div)`
    display: grid;
    margin-top: 48px;
    width: min(1200px, calc(100% - 40px));
    margin-left: auto;
    margin-right: auto;
    align-items: stretch;
    grid-template-columns: repeat(auto-fit, minmax(min(350px, 100%), 1fr));
    gap: 32px;

    @media (max-width: 768px) {
        grid-template-columns: 1fr;
        gap: 24px;
        margin-top: 32px;
        padding: 0 8px;
    }

    @media (min-width: 1200px) {
        gap: 40px;
        margin-top: 56px;
        grid-template-columns: repeat(auto-fit, minmax(min(400px, 100%), 1fr));
    }
`;

export const StyledArticleCard = styled(motion.div)`
    width: 100%;

    & > section {
        height: 100%;
    }
`;

export const StyledArticleDescription = styled(motion.p)`
    font-size: 1.125rem;
    color: #595959;
    margin-bottom: 40px;
    max-width: 62ch;
    margin-left: auto;
    margin-right: auto;
    line-height: 1.6;
    text-align: center;

    @media (min-width: 600px) {
        font-size: 1.25rem;
    }
`;
