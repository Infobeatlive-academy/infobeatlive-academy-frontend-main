import DashboardLayout from '@/app/components/dashboard/DashboardLayout';
import DashboardContent from '@/app/components/dashboard/DashboardContent';
import CreateExamForm from "@/app/components/dashboard/assessments/CreateExamForm";

const page = () => {
  return (
    <div>
    <DashboardLayout>
      <DashboardContent title='' description=''>
         <CreateExamForm />
      </DashboardContent>
    </DashboardLayout>
    </div>
  )
}

export default page
