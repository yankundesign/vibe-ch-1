import React from 'react';

import { Avatar, Text } from '@momentum-design/components/react';
import './homepage.css';

const HomePage: React.FC = () => {
    return (
        <div className="home-page-wrapper">
            <div className="home-page-header">
                <div className="home-page-left-section">
                    <Avatar size={64} iconName='placeholder-regular'></Avatar>
                </div>
                <div className="home-page-middle-section">
                    <div className="home-page-middle-section-first-line">
                        <Text type="heading-midsize-bold" tagname='span'>Overview</Text>
                        {/* <Button id="info-icon-button" variant="tertiary" size={20} prefixIcon="info-badge-filled" aria-label="info icon button"></Button>
                        <ToggleTip triggerID='info-icon-button' placement='bottom'>
                            This is a description about the page title.
                        </ToggleTip> */}
                        {/* TODO: make this a static chip without interaction */}
                        {/* <Chip label='Label'></Chip> */}
                    </div>
                    {/* <div className="home-page-middle-section-second-line">
                        <Text type="body-midsize-medium" tagname='span'>Description</Text>
                    </div> */}
                </div>
            </div>
            <div className="home-page-main-content">
                <div className="cards-grid">
                    {[1, 2, 3, 4, 5, 6].map((cardNum) => (
                        <div key={cardNum} className="placeholder-card">
                            <div className="card-title">
                                <Text type="heading-small-bold" tagname='div'>Overview Card {cardNum}</Text>
                            </div>
                            <div className="skeleton-content">
                                <div className="skeleton-line skeleton-line-full"></div>
                                <div className="skeleton-line skeleton-line-full"></div>
                                <div className="skeleton-line skeleton-line-full"></div>
                                <div className="skeleton-line skeleton-line-short"></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default HomePage;