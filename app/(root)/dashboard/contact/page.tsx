import DashboardLayout from '@/app/components/dashboard/DashboardLayout';
import DashboardContent from '@/app/components/dashboard/DashboardContent';
import ContactUsPage from "@/app/components/dashboard/contact/ContactPage";

const page = () => {
  return (
    <div>
    <DashboardLayout>
      <DashboardContent title='' description=''>
        <ContactUsPage />
      </DashboardContent>
    </DashboardLayout>
    </div>
  )
}

export default page
