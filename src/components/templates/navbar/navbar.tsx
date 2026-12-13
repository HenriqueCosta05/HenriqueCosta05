"use client";

import { useState } from "react";
import Logo from "../logo/logo";
import { NavbarProps } from "./navbar.interface";
import {
    StyledHeader,
    StyledContainer,
    StyledNav,
    StyledNavContent,
    StyledMenuButton,
    StyledMenuIcon,
    StyledDesktopMenu,
    StyledNavLink,
    StyledMobileMenu,
    StyledMobileMenuContent,
    StyledMobileNavLink
} from "./navbar.styles";
import { useTranslations } from "next-intl";
import { Selector } from "@/components/base";
import { useLanguageSwitch } from "@/hooks";

const languageOptions = [
    { value: "en-US", label: "English", shortLabel: "EN" },
    { value: "pt-BR", label: "Português", shortLabel: "PT" },
    { value: "es-ES", label: "Español", shortLabel: "ES" },
];

const Navbar = ({ logoText = "Henrique", highlightedText = "Costa" }: NavbarProps) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const t = useTranslations("navbar");
    const linkedinUrl = useTranslations("footer")("links.linkedin");

    const { switchLanguage, locale } = useLanguageSwitch();
    
    const handleMenuToggle = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const handleMobileLinkClick = () => {
        setIsMenuOpen(false);
    };

    return (
        <StyledHeader>
            <StyledContainer>
                <StyledNav>
                    <StyledNavContent>
                        <Logo
                            text={logoText}
                            highlightedText={highlightedText}
                        />

                        <StyledMenuButton
                            type="button"
                            onClick={handleMenuToggle}
                            aria-label={isMenuOpen ? t("closeMenu") : t("openMenu")}
                            aria-expanded={isMenuOpen}
                            aria-controls="mobile-menu"
                        >
                            <StyledMenuIcon
                                xmlns="http://www.w3.org/2000/svg"
                                fill="currentColor"
                                viewBox="0 0 16 16"
                                aria-hidden="true"
                            >
                                <path
                                    fillRule="evenodd"
                                    d="M2.5 12a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5"
                                />
                            </StyledMenuIcon>
                        </StyledMenuButton>

                        <StyledDesktopMenu>
                            <StyledNavLink
                                href="/#experience"
                            >
                                {t("menu.experience")}
                            </StyledNavLink>
                            <StyledNavLink
                                href="/#projects"
                            >
                                {t("menu.projects")}
                            </StyledNavLink>
                            <StyledNavLink
                                href="/#articles"
                            >
                                {t("menu.articles")}
                            </StyledNavLink>
                            <StyledNavLink href={linkedinUrl} target="_blank" rel="noopener noreferrer">
                                {t("menu.contact")}
                            </StyledNavLink>
                            <Selector
                                options={languageOptions}
                                ariaLabel={t("language")}
                                selectedOption={locale}
                                onChange={switchLanguage}
                            />
                        </StyledDesktopMenu>
                    </StyledNavContent>

                    <StyledMobileMenu
                        id="mobile-menu"
                        initial={{
                            height: 0,
                            zIndex: "-5",
                            padding: 0,
                            visibility: "hidden",
                        }}
                        animate={{
                            height: isMenuOpen ? "auto" : 0,
                            zIndex: isMenuOpen ? "500" : "-5",
                            padding: isMenuOpen ? "20px" : 0,
                            visibility: isMenuOpen ? "visible" : "hidden",
                        }}
                        transition={{ duration: 0.5 }}
                    >
                        <StyledMobileMenuContent>
                            <StyledMobileNavLink
                                href="/#experience"
                                onClick={handleMobileLinkClick}
                            >
                                {t("menu.experience")}
                            </StyledMobileNavLink>
                            <StyledMobileNavLink
                                href="/#projects"
                                onClick={handleMobileLinkClick}
                            >
                                {t("menu.projects")}
                            </StyledMobileNavLink>
                            <StyledMobileNavLink
                                href="/#articles"
                                onClick={handleMobileLinkClick}
                            >
                                {t("menu.articles")}
                            </StyledMobileNavLink>
                            <StyledMobileNavLink
                                href={linkedinUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={handleMobileLinkClick}
                            >
                                {t("menu.contact")}
                            </StyledMobileNavLink>
                            <Selector
                                options={languageOptions}
                                ariaLabel={t("language")}
                                selectedOption={locale}
                                onChange={switchLanguage}
                            />
                        </StyledMobileMenuContent>
                    </StyledMobileMenu>
                </StyledNav>
            </StyledContainer>
        </StyledHeader>
    );
};

export default Navbar;
