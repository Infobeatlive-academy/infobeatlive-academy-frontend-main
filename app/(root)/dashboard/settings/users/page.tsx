
import DashboardLayout from '@/app/components/dashboard/DashboardLayout';
import DashboardContent from '@/app/components/dashboard/DashboardContent';
import UserManagementPage from "@/app/components/dashboard/settings/UsersLists"

const page = () => {
  return (
    <div>
    <DashboardLayout>
      <DashboardContent title='' description=''>
        <UserManagementPage />
      </DashboardContent>
    </DashboardLayout>
    </div>
  )
}

export default page
