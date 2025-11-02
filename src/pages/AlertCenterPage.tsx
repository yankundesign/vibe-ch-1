import React from 'react';

import { Avatar, Text } from '@momentum-design/components/react';
import './alertcenter.css';

const AlertCenterPage: React.FC = () => {
    return (
        <div className="alert-center-wrapper">
            <div className="alert-center-header">
                <div className="alert-center-left-section">
                    <Avatar size={64} iconName='placeholder-regular'></Avatar>
                </div>
                <div className="alert-center-middle-section">
                    <div className="alert-center-middle-section-first-line">
                        <Text type="heading-midsize-bold" tagname='span'>Alert Center</Text>
                    </div>
                </div>
            </div>
            <div className="alert-center-main-content">
                {/* Main content area - empty for now */}
            </div>
        </div>
    );
};

export default AlertCenterPage;

