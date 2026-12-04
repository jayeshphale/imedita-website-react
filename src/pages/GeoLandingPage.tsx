import React from 'react';
import { Navigate, useOutletContext } from 'react-router-dom';
import { GeoLandingTemplate } from '../components/landing-pages/GeoLandingTemplate';
import { getGeoLandingByKey } from '../data/landing-pages';

interface GeoLandingPageProps {
  landingKey: string;
}

export const GeoLandingPage: React.FC<GeoLandingPageProps> = ({ landingKey }) => {
  const context = (useOutletContext() as {
    handleOpenDemo?: (courseName?: string) => void;
    openDemoModal?: (courseName?: string) => void;
  } | null) || {};
  const onOpenDemo = context.handleOpenDemo || context.openDemoModal || (() => {});

  const data = getGeoLandingByKey(landingKey);
  if (!data) {
    return <Navigate to="/" replace />;
  }

  return <GeoLandingTemplate key={data.key} data={data} onOpenDemo={onOpenDemo} />;
};

export default GeoLandingPage;
