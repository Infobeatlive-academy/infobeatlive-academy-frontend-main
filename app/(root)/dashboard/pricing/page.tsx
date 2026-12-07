
import DashboardLayout from '@/app/components/dashboard/DashboardLayout';
import DashboardContent from '@/app/components/dashboard/DashboardContent';
import { PricingSection } from "@/app/components/home/pricingPage";

const page = () => {
  return (
    <div>
    <DashboardLayout>
      <DashboardContent title='' description=''>
        <PricingSection />
      </DashboardContent>
    </DashboardLayout>
    </div>
  )
}

export default page
