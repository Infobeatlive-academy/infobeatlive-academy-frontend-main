import TermsAndConditionsPage from '@/app/components/dashboard/settings/TermsAndConditionsPage'
import DashboardLayout from '@/app/components/dashboard/DashboardLayout';
import DashboardContent from '@/app/components/dashboard/DashboardContent';

const Page = () => {
  return (
    <div>
       <DashboardLayout>
      <DashboardContent title='' description=''>
      <TermsAndConditionsPage />
       </DashboardContent>
     </DashboardLayout>
    </div>
  )
}

export default Page