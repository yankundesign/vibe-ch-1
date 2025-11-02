import React, { useState } from 'react';
import { Avatar, Text } from '@momentum-design/components/react';
import WorkspaceDashboard from '../components/WorkspaceDashboard/WorkspaceDashboard';
import './analytics.css';

const AnalyticsPage: React.FC = () => {
    const [activeTab, setActiveTab] = useState('workspace');

    const tabs = [
        { id: 'workspace', label: 'Workspace' },
        { id: 'users', label: 'Users' },
        { id: 'devices', label: 'Devices' },
        { id: 'meetings', label: 'Meetings' }
    ];

    return (
        <div className="analytics-page-wrapper">
            <div className="analytics-page-header">
                <div className="analytics-page-left-section">
                    <Avatar size={64} iconName='analysis-regular'></Avatar>
                </div>
                <div className="analytics-page-middle-section">
                    <div className="analytics-page-middle-section-first-line">
                        <Text type="heading-midsize-bold" tagname='span'>Analytics</Text>
                    </div>
                </div>
            </div>
            <div className="analytics-page-main-content">
                <div className="custom-tabs">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            className={`custom-tab ${activeTab === tab.id ? 'active' : ''}`}
                            onClick={() => setActiveTab(tab.id)}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>
                
                <div className="analytics-tab-content">
                    {activeTab === 'workspace' && <WorkspaceDashboard />}
                    {activeTab === 'users' && (
                        <div className="placeholder-content">
                            <Text type="heading-small-medium">Users Analytics - Coming Soon</Text>
                        </div>
                    )}
                    {activeTab === 'devices' && (
                        <div className="placeholder-content">
                            <Text type="heading-small-medium">Devices Analytics - Coming Soon</Text>
                        </div>
                    )}
                    {activeTab === 'meetings' && (
                        <div className="placeholder-content">
                            <Text type="heading-small-medium">Meetings Analytics - Coming Soon</Text>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AnalyticsPage;

