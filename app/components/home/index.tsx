
import HeroSlider from "@/app/components/home/_components/HeroSlider";
import SolutionsSection from "@/app/components/home/_components/Solutions"
import DigitalBanking from "@/app/components/home/_components/DigitalBanking";
import PersonalBanking from "@/app/components/home/_components/PersonalBanking";
import BusinessSolutions from "@/app/components/home/_components/BusinessSolutions"; 
import BankingServices from "@/app/components/home/_components/BankingServices";
import Newsletter from "@/app/components/home/_components/Newsletter";
import MobileApp from "@/app/components/home/_components/MobileApp";



export default function Home() {
  return (
    <main>
    <HeroSlider />
    <SolutionsSection />
    <DigitalBanking />
    <PersonalBanking />
    <BusinessSolutions />
    <BankingServices />
    <Newsletter />
    <MobileApp />
    </main>
  );
}