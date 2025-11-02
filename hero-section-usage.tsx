// Example of how to use your ContainerScroll component for the first section

import { ContainerScroll } from "./component1";

export function HeroSection() {
  return (
    <ContainerScroll
      titleComponent={
        <div className="text-center space-y-4">
          <h1 className="text-4xl md:text-6xl font-bold text-white">
            Produits d'assurance désignés
          </h1>
          <h2 className="text-4xl md:text-6xl font-bold text-white bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600">
            pour l'Afrique de l'Ouest
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 mt-4">
            Une plateforme d'assurance à l'ère du digital
          </p>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Avec une plateforme intégrale à l'ère du digital
          </p>
        </div>
      }
    >
      {/* This is what goes inside the 3D card */}
      {/* Could be a screenshot of the platform or a demo */}
      <div className="flex items-center justify-center h-full w-full bg-gradient-to-br from-blue-900 via-purple-900 to-black">
        <div className="text-center text-white p-8">
          {/* Placeholder for platform visual */}
          <div className="text-6xl mb-4">📊</div>
          <p className="text-2xl">Votre plateforme d'assurance digitale</p>
          <p className="text-lg mt-4 text-gray-300">
            Gestion complète en ligne
          </p>
        </div>
      </div>
    </ContainerScroll>
  );
}

