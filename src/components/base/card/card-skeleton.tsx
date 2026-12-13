import styled, { keyframes } from "styled-components";

const pulse = keyframes`
    0%, 100% { opacity: 1; }
    50% { opacity: 0.5; }
`;

const Wrapper = styled.div<{ $lines: number }>`
    width: 100%;
    box-sizing: border-box;
    min-height: ${props => 120 + props.$lines * 28}px;
    padding: 24px;
    border-radius: 16px;
    border: 1px solid rgba(0, 0, 0, 0.05);
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
    display: flex;
    flex-direction: column;
    gap: 14px;
    animation: ${pulse} 1.4s ease-in-out infinite;

    @media (prefers-reduced-motion: reduce) {
        animation: none;
    }
`;

const Bar = styled.span<{ $width: string; $height?: number }>`
    display: block;
    width: ${props => props.$width};
    height: ${props => props.$height ?? 14}px;
    border-radius: 6px;
    background: rgba(30, 64, 175, 0.08);
`;

export default function CardSkeleton({ lines = 3 }: { lines?: number }) {
    return (
        <Wrapper $lines={lines} aria-hidden="true">
            <Bar $width="45%" $height={24} />
            <Bar $width="30%" />
            {Array.from({ length: lines }, (_, index) => (
                <Bar key={index} $width={index === lines - 1 ? "60%" : "100%"} />
            ))}
        </Wrapper>
    );
}
