import DashboardLayout from '@/app/components/dashboard/DashboardLayout';
import DashboardContent from '@/app/components/dashboard/DashboardContent';
import AcademyDocsPage from '@/app/components/home/docs/AcademyDocsPage';

const page = () => {
  return (
    <div>
    <DashboardLayout>
      <DashboardContent title='' description=''>
        <AcademyDocsPage />
      </DashboardContent>
    </DashboardLayout>
    </div>
  )
}

export default page
