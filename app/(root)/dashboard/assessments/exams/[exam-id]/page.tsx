import DashboardLayout from '@/app/components/dashboard/DashboardLayout';
import DashboardContent from '@/app/components/dashboard/DashboardContent';
import ExamPracticePage from "@/app/components/dashboard/assessments/exams/ExamPracticePage";

const page = () => {
  return (
    <div>
    <DashboardLayout>
      <DashboardContent title='' description=''>
         <ExamPracticePage />
      </DashboardContent>
    </DashboardLayout>
    </div>
  )
}

export default page
