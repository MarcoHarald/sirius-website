"use client";
import { cn } from "@/lib/utils";
import {
  IconAdjustmentsBolt,
  IconCloud,
  IconCurrencyDollar,
  IconEaseInOut,
  IconHeart,
  IconHelp,
  IconRouteAltLeft,
  IconTerminal2,
  IconShieldLock,
  IconApi,
  IconFileSpreadsheet,
} from "@tabler/icons-react";

export function FeaturesSection() {
  const features = [
    {
      title: "Contrat simplifiée",
      description:
        "Création de contrat simplifiée par soumission de fichier Excel.",
      icon: <IconFileSpreadsheet />,
    },
    {
      title: "Souscription en masse",
      description:
        "Gérez plusieurs souscriptions simultanément avec une facilité déconcertante.",
      icon: <IconEaseInOut />,
    },
    {
      title: "Gestion électronique",
      description:
        "Gestion électronique des documents, agences, et apporteurs.",
      icon: <IconCloud />,
    },
    {
      title: "Gestion des sinistres",
      description: "Introduction, traitement et résolution de sinistres.",
      icon: <IconAdjustmentsBolt />,
    },
    {
      title: "Intégration API",
      description:
        "Intégration API chez les partenaires avec paramétrage des commissions.",
      icon: <IconApi />,
    },
    {
      title: "2FA Sécurité",
      description: "Authentification à deux facteurs pour une sécurité maximale.",
      icon: <IconShieldLock />,
    },
    {
      title: "Contrôle centralisé",
      description:
        "Contrôle centralisé des accès pour une conformité totale.",
      icon: <IconRouteAltLeft />,
    },
    {
      title: "Sur mesure",
      description: "Configuration avancée adaptée à vos défis spécifiques.",
      icon: <IconTerminal2 />,
    },
  ];
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 relative z-10 py-10 max-w-7xl mx-auto px-6">
      {features.map((feature, index) => (
        <Feature key={feature.title} {...feature} index={index} />
      ))}
    </div>
  );
}

const Feature = ({
  title,
  description,
  icon,
  index,
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
  index: number;
}) => {
  return (
    <div
      className={cn(
        "flex flex-col lg:border-r py-10 relative group/feature border-gray-800",
        (index === 0 || index === 4) && "lg:border-l border-gray-800",
        index < 4 && "lg:border-b border-gray-800"
      )}
    >
      {index < 4 && (
        <div className="opacity-0 group-hover/feature:opacity-100 transition duration-200 absolute inset-0 h-full w-full bg-gradient-to-t from-gray-900 to-transparent pointer-events-none" />
      )}
      {index >= 4 && (
        <div className="opacity-0 group-hover/feature:opacity-100 transition duration-200 absolute inset-0 h-full w-full bg-gradient-to-b from-gray-900 to-transparent pointer-events-none" />
      )}
      <div className="mb-4 relative z-10 px-10 text-blue-400">
        {icon}
      </div>
      <div className="text-lg font-bold mb-2 relative z-10 px-10">
        <div className="absolute left-0 inset-y-0 h-6 group-hover/feature:h-8 w-1 rounded-tr-full rounded-br-full bg-gray-700 group-hover/feature:bg-blue-500 transition-all duration-200 origin-center" />
        <span className="group-hover/feature:translate-x-2 transition duration-200 inline-block text-white">
          {title}
        </span>
      </div>
      <p className="text-sm text-gray-400 max-w-xs relative z-10 px-10">
        {description}
      </p>
    </div>
  );
};

