import { languagesFor } from "../site";
import { ProductHero } from "../components/sections/ProductHero";
import { ModuleNav } from "../components/ModuleNav";
import { Promote } from "../components/sections/Promote";
import { ThreeSolutions } from "../components/sections/deck/ThreeSolutions";
import {
  AbResult,
  EngineCapabilities,
  EngineEffects,
  EngineFlow,
  EngineSettings,
} from "../components/sections/deck/EngineModule";
import {
  WaiterCapabilities,
  WaiterEffects,
  WaiterWow,
} from "../components/sections/deck/WaiterModule";
import {
  AudienceEffects,
  AudienceMatching,
  AudiencePipeline,
} from "../components/sections/deck/AudienceModule";
import { ProfileHub } from "../components/sections/deck/ProfileHub";
import { CdpFlow, CdpModules } from "../components/sections/deck/CdpBlock";
import { RevenueImpact } from "../components/sections/deck/RevenueImpact";
import { Security } from "../components/sections/Security";
import { LeadForm } from "../components/sections/LeadForm";
import { Channels } from "../components/sections/Channels";
import { Faq } from "../components/sections/Faq";
import { Footer } from "../components/sections/Footer";

export const metadata = {
  title: "Food2Mood — for business",
  description:
    "Three Food2Mood modules: a recommendation engine over API, prompts for the waiter assistant and taste audiences for marketing, plus CDP tools.",
  alternates: { canonical: "/for-business/", languages: languagesFor("/for-business/") },
};

/** Английская версия бизнес-раздела: тот же состав секций с lang="en". */
export default function ForBusinessEn() {
  return (
    <main id="content" lang="en" className="theme-night w-full [overflow-x:clip] bg-surface pb-[92px] lg:pb-0">
      <ProductHero lang="en" current="/for-business/" tone="dark" />
      <ModuleNav lang="en" />
      <Promote lang="en" leadHref="#lead" />
      <ThreeSolutions lang="en" leadHref="#engine" />

      <EngineCapabilities lang="en" />
      <AbResult lang="en" />
      <EngineFlow lang="en" />
      <EngineSettings lang="en" />
      <EngineEffects lang="en" />

      <WaiterCapabilities lang="en" />
      <WaiterWow lang="en" />
      <WaiterEffects lang="en" />

      <AudiencePipeline lang="en" />
      <AudienceMatching lang="en" />
      <AudienceEffects lang="en" />

      <ProfileHub lang="en" />
      <CdpFlow lang="en" />
      <CdpModules lang="en" />
      <RevenueImpact lang="en" />

      <Security lang="en" />
      <LeadForm lang="en" />
      <Channels lang="en" />
      <Faq lang="en" />
      <Footer lang="en" />
    </main>
  );
}
