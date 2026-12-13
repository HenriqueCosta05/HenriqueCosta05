import { Tab, Tabs } from "@mui/material";
import styled from "styled-components";

export const StyledTab = styled(Tab)`
    text-transform: none !important;
    font-family: inherit !important;
    font-weight: 500 !important;
    font-size: 16px !important;
    color: #595959 !important;
    min-width: 120px !important;
    transition: all 0.3s ease !important;

    &.Mui-selected {
        font-weight: 700 !important;
        color: #1e3a8a !important;
    }

    &:hover {
        color: #1e3a8a !important;
    }

    &.Mui-focusVisible {
        outline: 3px solid #1e40af;
        outline-offset: -3px;
    }
`;


export const StyledTabsContainer = styled(Tabs)`
    border-bottom: 1px solid #e5e7eb !important;
    margin-bottom: 16px !important;

    .MuiTabs-indicator {
        height: 0 !important;
    }
`;

export const TabsWrapper = styled.div`
    display: flex;
    align-items: center;
    justify-content: flex-start;
    gap: 16px;
    overflow-x: auto;
    padding-bottom: 8px;

    &::-webkit-scrollbar {
        display: none;
    }
`;

export const TabLabel = styled.span`
    font-size: 16px;
    font-weight: 500;
`;
