// app/dashboard/page.tsx
'use client';
import React from 'react';
import Settings from '@/app/components/dashboard/settings/settings';
import AccountSettingsPage from '@/app/components/dashboard/settings/AccountSettings';

const Page: React.FC = () => {

  return (
    <div> 
      {/* <Settings /> */}
      <AccountSettingsPage />
    </div>
  );
};

export default Page;
