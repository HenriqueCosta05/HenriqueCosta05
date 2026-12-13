import { Card, CardSkeleton } from "@/components/base";
import * as S from "./experience.styles";
import { useTranslations, useLocale } from "next-intl";
import type {Experience as APIExperience} from "../../../../sanity/types/experiences";
import { useEffect, useState } from "react";
import { getExperiences } from "@/services";
import { dateStringToLocaleDate, getLocaleKey, portableTextToBulletPoints } from "@/utils";


const Experience = ({ initialData }: { initialData?: APIExperience[] }) => {
    const [experiencesData, setExperiencesData] = useState<APIExperience[]>(initialData ?? []);
    const [isLoading, setIsLoading] = useState(initialData === undefined);
    const currentLocale = useLocale();
    const t = useTranslations("experience");

    useEffect(() => {
        if (initialData !== undefined) return;
        const fetchExperiencesDataArr = async () => {
            const data = await getExperiences();
            setExperiencesData(data);
        };
        fetchExperiencesDataArr().finally(() => setIsLoading(false));
    }, [initialData]);

    return (
        <S.StyledExperienceSection id="experience">
            <S.StyledExperienceTitle>{t("title")}</S.StyledExperienceTitle>
            <S.StyledExperienceDescription>{t("description")}</S.StyledExperienceDescription>
            <S.StyledExperienceGrid aria-busy={isLoading}>
                {isLoading && <><CardSkeleton lines={5} /><CardSkeleton lines={4} /></>}
                {experiencesData.map((experience) => {
                    const localeKey = getLocaleKey(currentLocale);
                    
                    const position = experience.position?.[localeKey] || '';
                    const description = experience.description?.[localeKey] || [];
                    const technologies = experience.technologies?.[localeKey] || [];
                                        
                    return (
                        <Card
                           key={experience._id}
                           title={position}
                           subtitle={experience.employmentType?.[localeKey]}
                           endSubtitle={`${dateStringToLocaleDate(experience.startDate ?? '', currentLocale)} - ${dateStringToLocaleDate(experience.endDate ?? '', currentLocale) || t("shared.current")}`}
                           bulletPoints={portableTextToBulletPoints(description)}
                           flags={technologies.map((tech: string) => ({ name: tech }))}
                           cta={{
                            title: experience.cta?.text?.[localeKey] || '',
                            to: experience.cta?.linkUrl || '',
                           }}
                            
                        />
                    );
                })}
            </S.StyledExperienceGrid>
        </S.StyledExperienceSection>
    );
}

export default Experience;