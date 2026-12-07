
import DashboardLayout from '@/app/components/dashboard/DashboardLayout';
import DashboardContent from '@/app/components/dashboard/DashboardContent';
import WatchedVideoDemoPageHome from '@/app/components/home/WatchedVideoDemoPage';
// import UserManagementPage from "@/app/components/dashboard/settings/UsersLists"
//import WatchedVideoDemoPage from '@/app/components/dashboard/settings/WatchedVideoDemoPage';

const page = () => {
  return (
    <div>
    {/* <DashboardLayout> */}
      {/* <DashboardContent title='' description=''> */}
        {/* <UserManagementPage /> */}
        <WatchedVideoDemoPageHome />
      {/* </DashboardContent> */}
    {/* </DashboardLayout> */}
    </div>
  )
}

export default page
