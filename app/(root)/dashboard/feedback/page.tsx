
import DashboardLayout from '@/app/components/dashboard/DashboardLayout';
import DashboardContent from '@/app/components/dashboard/DashboardContent';
import FeedbackPage from "@/app/components/dashboard/feedback/FeedbackPage";

const page = () => {
  return (
    <div>
    <DashboardLayout>
      <DashboardContent title='' description=''>
        <FeedbackPage />
      </DashboardContent>
    </DashboardLayout>
    </div>
  )
}

export default page
