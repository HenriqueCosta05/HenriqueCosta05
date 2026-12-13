import Button from "../button/button";
import { CardProps } from "./card.interface";
import * as S from "./card.style";

export default function Card(Props: CardProps) {
    const { image, title, subtitle, endSubtitle, description, flags, cta, orientation = "vertical", bulletPoints } = Props;
    return (
        <S.StyledCardWrapper $orientation={orientation}>
            {image && (
                <S.StyledCardImage>
                    <img src={image?.src} alt={image?.alt ?? ""} loading="lazy" />
                </S.StyledCardImage>
            )}
            <S.StyledCardContent>
                <S.StyledCardTitle>{title}</S.StyledCardTitle>
                {(subtitle || endSubtitle) && (
                    <S.StyledCardSubtitleWrapper>
                        {subtitle && <S.StyledCardSubtitle>{subtitle}</S.StyledCardSubtitle>}
                        {endSubtitle && <S.StyledCardSubtitle>{endSubtitle}</S.StyledCardSubtitle>}
                    </S.StyledCardSubtitleWrapper>
                )}
                {description && <S.StyledCardDescription>{description}</S.StyledCardDescription>}
                {bulletPoints && bulletPoints.length > 0 && (
                    <S.StyledCardBulletPoints>
                        {bulletPoints.map((point, index) => (
                            <S.StyledCardBulletPoint key={index}>{point}</S.StyledCardBulletPoint>
                        ))}
                    </S.StyledCardBulletPoints>
                )}
                {flags && Object.keys(flags).length > 0 && (
                    <S.StyledCardFlags>
                        {Object.values(flags).map((flag, index) => (
                            <S.StyledCardFlag key={index}>{flag.name}</S.StyledCardFlag>
                        ))}
                    </S.StyledCardFlags>
                )}
                {cta?.to && cta.to !== "#" && cta.title && (
                    <S.StyledCardRow>
                        <Button href={cta.to} txt={cta.title} />
                    </S.StyledCardRow>
                )}
            </S.StyledCardContent>
        </S.StyledCardWrapper>
    );
}
