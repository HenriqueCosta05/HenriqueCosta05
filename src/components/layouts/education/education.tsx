import { Card, CardSkeleton } from "@/components/base";
import * as S from "./education.styles";
import { useTranslations, useLocale } from "next-intl";
import type { Education as APIEducation } from "../../../../sanity/types/education";
import { useEffect, useState } from "react";
import { getEducations } from "@/services";
import { dateStringToLocaleDate, getLocaleKey, portableTextToBulletPoints } from "@/utils";


const Education = ({ initialData }: { initialData?: APIEducation[] }) => {
    const [educationsData, setEducationsData] = useState<APIEducation[]>(initialData ?? []);
    const [isLoading, setIsLoading] = useState(initialData === undefined);
    const currentLocale = useLocale();
    const t = useTranslations("education");

    useEffect(() => {
        if (initialData !== undefined) return;
        const fetchEducationsDataArr = async () => {
            const data = await getEducations();
            setEducationsData(data);
        };
        fetchEducationsDataArr().finally(() => setIsLoading(false));
    }, [initialData]);

    return (
        <S.StyledEducationSection id="education">
            <S.StyledEducationTitle>{t("title")}</S.StyledEducationTitle>
            <S.StyledEducationDescription>{t("description")}</S.StyledEducationDescription>
            <S.StyledEducationGrid aria-busy={isLoading}>
                {isLoading && <CardSkeleton lines={4} />}
                {educationsData.map((education) => {
                    const localeKey = getLocaleKey(currentLocale);

                    const degree = education.degree?.[localeKey] || '';
                    const fieldOfStudy = education.fieldOfStudy?.[localeKey] || '';
                    const description = education.description?.[localeKey] || [];
                    const honors = education.honors?.[localeKey] || [];

                    return (
                        <Card
                           key={education._id}
                           title={education.institution?.[localeKey] || ''}
                           subtitle={[degree, fieldOfStudy].filter(Boolean).join(', ')}
                           endSubtitle={`${dateStringToLocaleDate(education.startDate ?? '', currentLocale)} - ${dateStringToLocaleDate(education.endDate ?? '', currentLocale) || t("shared.current")}`}
                           bulletPoints={portableTextToBulletPoints(description)}
                           cta={{
                            title: education.cta?.text?.[localeKey] || '',
                            to: education.cta?.linkUrl || '',
                           }}
                        />
                    );
                })}
            </S.StyledEducationGrid>
        </S.StyledEducationSection>
    );
}

export default Education;
