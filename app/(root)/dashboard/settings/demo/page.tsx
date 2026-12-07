
import DashboardLayout from '@/app/components/dashboard/DashboardLayout';
import DashboardContent from '@/app/components/dashboard/DashboardContent';
import WatchedVideoDemoPage from '@/app/components/dashboard/settings/WatchedVideoDemoPage';

const page = () => {
  return (
    <div>
    <DashboardLayout>
      <DashboardContent title='' description=''>
        <WatchedVideoDemoPage />
      </DashboardContent>
    </DashboardLayout>
    </div>
  )
}

export default page
