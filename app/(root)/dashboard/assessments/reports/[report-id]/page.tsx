import DashboardLayout from '@/app/components/dashboard/DashboardLayout';
import DashboardContent from '@/app/components/dashboard/DashboardContent';
import ExamReportPage from "@/app/components/dashboard/assessments/report/report";

const page = () => {
  return (
    <div>
    <DashboardLayout>
      <DashboardContent title='' description=''>
         <ExamReportPage />
      </DashboardContent>
    </DashboardLayout>
    </div>
  )
}

export default page
