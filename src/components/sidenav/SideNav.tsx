import React, { useCallback } from 'react'
import { SideNavigation, MenuSection, NavMenuItem, Icon } from '@momentum-design/components/react'
import { useNavigate, useLocation } from 'react-router-dom'
import './sidenav.css';

interface SideNavProps {
    isSideNavExpanded: boolean;
    setIsSideNavExpanded: React.Dispatch<React.SetStateAction<boolean>>;
}

const SideNav: React.FC<SideNavProps> = ({ isSideNavExpanded, setIsSideNavExpanded }: SideNavProps) => {
    const navigate = useNavigate();
    const location = useLocation();

    const handleSideNavToggle = useCallback(
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (e: any) => {
            const newToggleState = e.detail.expanded;
            setIsSideNavExpanded(newToggleState);
        }, [setIsSideNavExpanded],
    );

    const handleNavItemClick = useCallback((path: string) => {
        navigate(path);
    }, [navigate]);

    return (
        <>
            <SideNavigation expanded={isSideNavExpanded} onToggle={handleSideNavToggle} variant="flexible" footerText="Customer Name" grabberBtnAriaLabel="Toggle Side navigation" parentNavTooltipText="Contains active navmenuitem" className="sidenav">
                <MenuSection slot="scrollable-menubar" showDivider>
                    <NavMenuItem 
                        iconName="home-regular" 
                        navId="1" 
                        label="Overview"
                        active={location.pathname === '/'}
                        onClick={() => handleNavItemClick('/')}
                    ></NavMenuItem>
                    <NavMenuItem 
                        iconName="alert-regular" 
                        navId="2" 
                        label="Alert Center"
                        active={location.pathname === '/alert-center'}
                        onClick={() => handleNavItemClick('/alert-center')}
                    ></NavMenuItem>
                </MenuSection>
                <MenuSection slot="scrollable-menubar" showDivider headerText="MONITORING">
                    <NavMenuItem 
                        iconName="analysis-regular" 
                        navId="3" 
                        label="Analytics"
                        active={location.pathname === '/analytics'}
                        onClick={() => handleNavItemClick('/analytics')}
                    ></NavMenuItem>
                    <NavMenuItem iconName="diagnostics-regular" navId="4" label="Troubleshooting"></NavMenuItem>
                    <NavMenuItem iconName="document-regular" navId="5" label="Reports"></NavMenuItem>
                </MenuSection>
                <MenuSection slot="scrollable-menubar" showDivider headerText="MANAGEMENT">
                    <NavMenuItem iconName="user-regular" navId="6" label="Users"></NavMenuItem>
                    <NavMenuItem iconName="people-regular" navId="7" label="Groups"></NavMenuItem>
                    <NavMenuItem iconName="location-regular" navId="8" label="Locations"></NavMenuItem>
                    <NavMenuItem iconName="folder-regular" navId="9" label="Workspaces"></NavMenuItem>
                    <NavMenuItem iconName="devices-regular" navId="10" label="Devices"></NavMenuItem>
                    <NavMenuItem iconName="apps-regular" navId="11" label="Apps"></NavMenuItem>
                    <NavMenuItem iconName="contact-card-regular" navId="12" label="Account"></NavMenuItem>
                    <NavMenuItem iconName="blocked-regular" navId="13" label="Security"></NavMenuItem>
                    <NavMenuItem iconName="settings-regular" navId="14" label="Organization Settings"></NavMenuItem>
                </MenuSection>
                <MenuSection slot="scrollable-menubar" headerText="SERVICES">
                    <NavMenuItem iconName="refresh-regular" navId="15" label="Updates & Migrations"></NavMenuItem>
                    <NavMenuItem iconName="chat-regular" navId="16" label="Messaging"></NavMenuItem>
                    <NavMenuItem iconName="meetings-regular" navId="17" label="Meeting"></NavMenuItem>
                    <NavMenuItem iconName="handset-regular" navId="18" label="Calling"></NavMenuItem>
                    <NavMenuItem iconName="ethernet-regular" navId="19" label="PSTN & Routing"></NavMenuItem>
                    <NavMenuItem iconName="help-regular" navId="20" label="Customer Assist"></NavMenuItem>
                </MenuSection>
                <Icon slot="brand-logo" name="apple-bold"></Icon>
            </SideNavigation>
        </>
    );
};

export default SideNav;