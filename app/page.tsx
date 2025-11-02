import { ContainerScroll } from "../components/ContainerScroll";
import { HeroSection } from "../components/HeroSection";
import { FeaturesSection } from "../components/FeaturesSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      <HeroSection />
      <div className="bg-black">
        <ContainerScroll
          titleComponent={
            <div className="text-center space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold text-white">
                Solution robuste, Expérience fluide
              </h1>
              <p className="text-xl md:text-2xl text-gray-300 mt-4">
                Insights et données en temps réel
              </p>
            </div>
          }
        >
        {/* Content inside the 3D card */}
        <div className="flex items-center justify-center h-full w-full bg-gradient-to-br from-blue-900 via-purple-900 to-black">
          <div className="text-center text-white p-8">
            <div className="text-6xl mb-4">📊</div>
            <p className="text-2xl">Votre plateforme d&apos;assurance digitale</p>
            <p className="text-lg mt-4 text-gray-300">
              Gestion complète en ligne
            </p>
          </div>
        </div>
      </ContainerScroll>
      </div>
      <div className="bg-black py-16">
        <FeaturesSection />
      </div>
    </main>
  );
}

