// import PlatformWarRoom from "./pages/PlatformWarRoom";
// import EmpireVerticals from "./pages/EmpireVerticals";
import { Toaster } from "./components/ui/sonner";
import { DebugOverlay } from "./components/DebugOverlay";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
// import FollowListPage from "./pages/FollowListPage";
// import Notifications from "@/pages/Notifications";
// import Messages from "@/pages/Messages";
// import MessageThread from "@/pages/MessageThread";
import { Route, Switch, useLocation } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { AuthProvider } from "./contexts/AuthContext";
import { CreatorModeProvider } from "./contexts/CreatorModeContext";
import Home from "./pages/Home";
import { FoundingCreatorPage, FoundingCreatorsRoster } from "./pages/FoundingCreatorPages";
import BiggestBWorld from "./pages/BiggestBWorld";
import ReshulaWorld from "./pages/ReshulaWorld";
import ReshulaProfile from "./pages/ReshulaProfile";
import MailyWorld from "./pages/MailyWorld";
import AdyWorld from "./pages/AdyWorld";
import DianaWorld from "./pages/DianaWorld";
import LeslieWorld from "./pages/LeslieWorld";
// import BusinessCardDesigner from "./pages/BusinessCardDesigner";
// import CardEditor from "./pages/CardEditor";
// import AICardDesigner from "./pages/AICardDesigner";
import Login from "./pages/Login";
import SignupPage from "./pages/SignupPage";
import Dashboard from "./pages/Dashboard";
import CreatorHome from "./pages/CreatorHome";
// import KingGemCenter from "./pages/king/KingGemCenter";
// import FlyerGenerator from "./pages/FlyerGenerator";
// import AnimatedFlyerStudio from "./pages/AnimatedFlyerStudio";
// import FontLibrary from "./pages/FontLibrary";
// import ImageLab from "./pages/ImageLab";
// import FlyerComposer from "./pages/FlyerComposer";
// import FlyerDesignStudio from "./pages/FlyerDesignStudio";
// import WhatsAppContentGenerator from "./pages/WhatsAppContentGenerator";
// import WhatsAppBotDashboard from "./pages/WhatsAppBotDashboard";
// import DayShiftDoctor from "./pages/DayShiftDoctor";
// import NurseConsole from "./pages/NurseConsole";
// import DesignDepartment from "./pages/DesignDepartment";
// import StudioSlots from "./pages/StudioSlots";
// import ContentDashboard from "./pages/ContentDashboard";
// import MonetizationPipeline from "./pages/MonetizationPipeline";
// import EmmaHome from "./pages/EmmaHome";
// import EmmaEmpire from "./pages/EmmaEmpire";
// import ChicaCockpit from './pages/ChicaCockpit';
// import EmmaResetDashboard from "./pages/EmmaResetDashboard";
// import EmmaSimpleView from "./pages/EmmaSimpleView";
// import EmmaNetworkHome from "./pages/EmmaNetworkHome";
// import LeadCapture from "./pages/LeadCapture";
// import PerformanceAnalytics from "./pages/PerformanceAnalytics";
import AppHeader from "./components/AppHeader";
// import KingUsers from "./pages/KingUsers";
// import Marketplace from "./pages/Marketplace";
// import MarketplaceCreate from "./pages/MarketplaceCreate";
// import MarketplaceManage from "./pages/MarketplaceManage";
// import MarketplaceAnalytics from "./pages/MarketplaceAnalytics";
// import MarketplaceProduct from "./pages/MarketplaceProduct";
// import University from "./pages/University";
// import KingCamShowreel from "./pages/KingCamShowreel";
// import KingCamScriptWriter from "./pages/KingCamScriptWriter";
// import KingCamEngine from "./pages/KingCamEngine";
// import EmmaUniversity from "./pages/EmmaUniversity";
// import Services from "./pages/Services";
import AIBot from "./pages/AIBot";
import OwnerControl from "./pages/OwnerControl";
import OwnerStatus from "./pages/OwnerStatus";
import AgentCommand from "./pages/AgentCommand";
import CreatorVideoStudio from "./pages/CreatorVideoStudio";
import CreatorWorkspace from "./pages/CreatorWorkspace";
import CaptionStage from "./pages/CaptionStage";
import VideoStudioTimelinePage from "./pages/VideoStudioTimelinePage";
// import VideoStudio from './pages/VideoStudio';
// import CreatorManagement from "./pages/CreatorManagement";
// import Onboard from "./pages/Onboard";
// // import { MultiPlatformPosting } from "./pages/MultiPlatformPosting"; // MERGED into SocialHub
// // import { ContentScheduler } from "./pages/ContentScheduler"; // MERGED into SocialHub
// import { CreatorAnalyticsDashboard } from "./pages/CreatorAnalyticsDashboard";
// // import { PlatformConnections } from "./pages/PlatformConnections"; // MERGED into SocialHub
// // import UnifiedContentPublisher from "./pages/UnifiedContentPublisher"; // MERGED into SocialHub
// import VaultLiveSimple from "./pages/VaultLiveSimple";
import EmmaNetwork from "./pages/EmmaNetwork";
// import InfluencerOnboarding from "./pages/InfluencerOnboarding";
// import InfluencerDashboard from "./pages/InfluencerDashboard";
// import JoinVaultLive from "./pages/JoinVaultLive";
// import ControlRoom from "./pages/ControlRoom";
import KingCamClone from "./pages/KingCamClone";
// import KingCamShowcase from "./pages/KingCamShowcase";
// import KingCamImport from "./pages/king/KingCamImport";
// import KingCamGallery from "./pages/king/KingCamGallery";
import LaunchCommand from "./pages/king/LaunchCommandWrapper";
// import SmartAlbum from "./pages/SmartAlbum";
// import VaultSnap from "./pages/VaultSnap";
// import VaultPass from "./pages/VaultPass";
// import VaultDrop from "./pages/VaultDrop";
// import VaultAnalytics from "./pages/VaultAnalytics";
// import VaultSpaceDashboard from "./pages/VaultSpaceDashboard";
// import KingCamDemos from "./pages/KingCamDemos";
// import KingCamTours from "./pages/KingCamTours";
// import KingBackOffice from "./pages/KingBackOffice";
// import KingEmpire from "./pages/KingEmpire";
// import KingMoneyMission from "./pages/KingMoneyMission";
// import KingLife from "./pages/KingLife";
// import AgentRoster from "./pages/AgentRoster";
// import KingEmmaOversight from "./pages/KingEmmaOversight";
// import PublicProfile from "./pages/PublicProfile";
// import EditProfile from "./pages/EditProfile";
import FeedPage from "./pages/Feed";
// import Explore from "./pages/Explore";
// import VideoEditorProjects from "./pages/videoeditor/VideoEditorProjects";
// import VideoEditor from "./pages/videoeditor/VideoEditor";
// import VaultPay from "./pages/VaultPay";
// import HollywoodReplacement from "./pages/HollywoodReplacement";
// import ScriptDirectorPage from "./pages/scripttovideo/ScriptDirectorPage";
// import MusicAI from "./pages/MusicAI";
// import MusicLibrary from "./pages/MusicLibrary";
// import ArtistStorefront from "./pages/ArtistStorefront";
// import DubbingAI from "./pages/DubbingAI";
// import ProofGate from "./pages/ProofGate";
// import DominicanSector from "./pages/DominicanSector";
// import VaultGuardian from "./pages/VaultGuardian";
// import CreatorSubscriptions from "./pages/CreatorSubscriptions";
// import FanSubscribe from "./pages/FanSubscribe";
// import CreatorToolbox from "./pages/CreatorToolbox";
// import ViralOptimizer from "./pages/tools/ViralOptimizer"; // @deprecated — use ViralOptimizerPage
// import ViralOptimizerPage from "./pages/ViralOptimizerPage";
// import CreatorEarnings from "./pages/CreatorEarnings";
// import AdminPayouts from "./pages/AdminPayouts";
// import AdminManualPayments from "./pages/AdminManualPayments";
// import PodcastStudio from "./pages/PodcastStudio";
// import SocialMediaAudit from "./pages/SocialMediaAudit"; // MERGED into SocialHub Audit tab
import PerformanceInsights from "./pages/PerformanceInsights";
import RecruiterDashboard from "./pages/RecruiterDashboard";
import PayoutSetup from "./pages/PayoutSetup";
import AdminTips from "./pages/AdminTips";
import GuiaCreador from "./pages/GuiaCreador";
import TelegramSetup from "./pages/TelegramSetup";
import BrowseLive from "./pages/BrowseLive";
import StreamView from "./pages/StreamView";
import GreatestShowLanding from "./pages/greatest-show/index";
// import GreatestShowStudio from "./pages/GreatestShowStudio";
import MailyProfile from "./pages/greatest-show/MailyProfile";
import DianaProfile from "./pages/greatest-show/DianaProfile";
import EmmaProfile from "./pages/greatest-show/EmmaProfile";
import TheBiggestBProfile from "./pages/greatest-show/TheBiggestBProfile";
import DelBaniaProfile from "./pages/greatest-show/DelBaniaProfile";
import AderlyProfile from "./pages/greatest-show/AderlyProfile";
import CanishaProfile from "./pages/greatest-show/CanishaProfile";
import LuvRoxieProfile from "./pages/greatest-show/LuvRoxieProfile";
import LirysProfile from "./pages/greatest-show/LirysProfile";
import LeslieProfile from "./pages/greatest-show/LeslieProfile";
  // @ts-ignore
import ChicaLoyaltyCommand from './pages/ChicaLoyaltyCommand';
  // @ts-ignore
import MyLoyaltyPortal from './pages/MyLoyaltyPortal';
import FitnessGoddesses from "./pages/greatest-show/FitnessGoddesses";
import PoleArtists from "./pages/greatest-show/PoleArtists";
import LifestyleGoddesses from "./pages/greatest-show/LifestyleGoddesses";
import EliteDancers from "./pages/greatest-show/EliteDancers";
import AdultContent from "./pages/greatest-show/AdultContent";
import CreatorApplication from "./pages/greatest-show/CreatorApplication";
import FanSubscription from "./pages/greatest-show/FanSubscription";
import AdminManualPayments from "./pages/AdminManualPayments";
import AdminPayouts from "./pages/AdminPayouts";
import AgentRoster from "./pages/AgentRoster";
import BrandDeals from "./pages/BrandDeals";
import ChicaCockpit from "./pages/ChicaCockpit";
import Chuuch from "./pages/Chuuch";
import ChuuchArchive from "./pages/ChuuchArchive";
import ChuuchCode from "./pages/ChuuchCode";
import ChuuchElders from "./pages/ChuuchElders";
import ChuuchEvents from "./pages/ChuuchEvents";
import ChuuchMedia from "./pages/ChuuchMedia";
import ChuuchMerch from "./pages/ChuuchMerch";
import ChuuchTeaching from "./pages/ChuuchTeaching";
import ChuuchTransition from "./pages/ChuuchTransition";
// import { ContentScheduler } from "./pages/ContentScheduler"; // MERGED into SocialHub
import { CreatorAnalyticsDashboard } from "./pages/CreatorAnalyticsDashboard";
import CreatorEarnings from "./pages/CreatorEarnings";
import CreatorManagement from "./pages/CreatorManagement";
import CreatorSubscriptionTiers from "./pages/CreatorSubscriptionTiers";
import CreatorSubscriptions from "./pages/CreatorSubscriptions";
import DayShiftDoctor from "./pages/DayShiftDoctor";
import DominicanSector from "./pages/DominicanSector";
import DubbingAI from "./pages/DubbingAI";
import EditProfile from "./pages/EditProfile";
import EmmaEmpire from "./pages/EmmaEmpire";
import EmmaHome from "./pages/EmmaHome";
import EmmaNetworkHome from "./pages/EmmaNetworkHome";
import FanSubscribe from "./pages/FanSubscribe";
import SubscriptionSuccess from "./pages/SubscriptionSuccess";
import HollywoodReplacement from "./pages/HollywoodReplacement";
import InfluencerDashboard from "./pages/InfluencerDashboard";
import JoinVaultLive from "./pages/JoinVaultLive";
import KingCamScriptWriter from "./pages/KingCamScriptWriter";
import KingContent from "./pages/KingContent";
import KingCamProfile from "./pages/KingCamProfile";
import KingCamGuide from "./pages/KingCamGuide";
import KingMoneyMission from "./pages/KingMoneyMission";
import KingUsers from "./pages/KingUsers";
import KingWaitlist from "./pages/KingWaitlist";
import MarkCubanAgent from "./pages/MarkCubanAgent";
import Marketplace from "./pages/Marketplace";
import MarketplaceAnalytics from "./pages/MarketplaceAnalytics";
import MarketplaceCreate from "./pages/MarketplaceCreate";
import MarketplaceManage from "./pages/MarketplaceManage";
import MarketplaceProduct from "./pages/MarketplaceProduct";
import MessageThread from "./pages/MessageThread";
import Messages from "./pages/Messages";
// import { MultiPlatformPosting } from "./pages/MultiPlatformPosting"; // MERGED into SocialHub
import OperatorDashboard from "./pages/OperatorDashboard";
// import { PlatformConnections } from "./pages/PlatformConnections"; // MERGED into SocialHub
import PublicProfile from "./pages/PublicProfile";
import ScriptDirectorPage from "./pages/scripttovideo/ScriptDirectorPage";
import Services from "./pages/Services";
import ShowPage from "./pages/ShowPage";
import TelegramMoneyHub from "./pages/TelegramMoneyHub";
// import UnifiedContentPublisher from "./pages/UnifiedContentPublisher"; // MERGED into SocialHub
import University from "./pages/University";
import VaultLiveSimple from "./pages/VaultLiveSimple";
import VaultX from "./pages/VaultX";
import ReleaseInfo from "./pages/ReleaseInfo";
import ViralOptimizer from "./pages/tools/ViralOptimizer";
import WhatsAppBotDashboard from "./pages/WhatsAppBotDashboard";
import WhatsAppContentGenerator from "./pages/WhatsAppContentGenerator";
// import CreatorSubscriptionTiers from "./pages/CreatorSubscriptionTiers";
// import CreatorPublicTiers from "./pages/CreatorPublicTiers";
// import ProtectedContentDemo from "./pages/ProtectedContentDemo";
// import MySubscriptions from "./pages/MySubscriptions";

// import { GuidedModeProvider } from "./contexts/GuidedModeContext";
import GettingStartedChecklist from "./components/GettingStartedChecklist";
// import KingVideoLab from "./pages/KingVideoLab";
// import KingAnalytics from "./pages/KingAnalytics";
// import KingWaitlist from "./pages/KingWaitlist";
// import EmpireDocPrompt from "./pages/EmpireDocPrompt";
// import EmpireBrain from "./pages/EmpireBrain";
// import EmpireBrainDashboard from "./pages/EmpireBrainDashboard";
// import EmpireBrainRules from "./pages/EmpireBrainRules";
// import EmpireState from "./pages/EmpireState";
// import AgentTracker from "./pages/AgentTracker";
// import EmpireBrainShowrunner from "./pages/EmpireBrainShowrunner";
// import ApparelLab from "./pages/ApparelLab";
// import EmmaAIAgentDashboard from "./pages/EmmaAIAgentDashboard";
// import MarkCubanAgent from "./pages/MarkCubanAgent";
// import RealEstateEmpire from "./pages/RealEstateEmpire";
// import BrandDeals from "./pages/BrandDeals";
// import NFCCards from "./pages/NFCCards";
// import Subscriptions from "./pages/Subscriptions";
// import VaultRemix from "./pages/VaultRemix";
// import VideoLab from "./pages/VideoLab";
// import VideoLabPro from "./pages/VideoLabPro";
// import VaultX from "./pages/VaultX";
// import CultureSelection from "./pages/CultureSelection";
// import ThumbnailGeneratorUI from "./pages/ThumbnailGeneratorUI";
// import VideoProductionStudio from './pages/VideoProductionStudio';
// import OnboardingV2 from "./pages/OnboardingV2";
// import CommandHubV2 from "./pages/CommandHubV2";
// import OwnerCockpit from "./pages/OwnerCockpit";
// import ChicasEmpire from "./pages/ChicasEmpire";
// import PresentationEmpire from "./pages/PresentationEmpire";
// import RecruitmentDashboard from "@/pages/RecruitmentDashboard";
// import EspionageDashboard from "./pages/EspionageDashboard";
// import AIEmpireDashboard from "@/pages/AIEmpireDashboard";
// import AppleQDashboard from "@/pages/AppleQDashboard";
// import PresentationEmpireCockpit from "./pages/PresentationEmpireCockpit";
// import EmpireCockpitV3 from './pages/EmpireCockpitV3';
// import EmpireCockpitV2 from "./pages/EmpireCockpitV2";
// import VaultMoment from "./pages/VaultMoment";
// import VaultRise from "./pages/VaultRise";
// import VaultCulture from "./pages/VaultCulture";
// import PresentationBuilder from "./pages/PresentationBuilder";
// import TelegramMoneyHub from "./pages/TelegramMoneyHub";
// import Chuuch from "./pages/Chuuch";
// import ChuuchElders from "./pages/ChuuchElders";
// import ChuuchArchive from "./pages/ChuuchArchive";
// import ChuuchTeaching from "./pages/ChuuchTeaching";
// import ChuuchMedia from "./pages/ChuuchMedia";
// import ChuuchMerch from "./pages/ChuuchMerch";
// import ChuuchTransition from "./pages/ChuuchTransition";
import ChuuchMembersPage from "./pages/ChuuchMembers";
import AgentApprovalInbox from "./pages/AgentApprovalInbox";
import AgentCommandTower from "./pages/AgentCommandTower";
import AgentLive from "./pages/AgentLive";
import BCBPanel from "./pages/BCBPanel";
import BotMonetizationDashboard from "./pages/BotMonetizationDashboard";
import ChicaFunnelManager from "./pages/ChicaFunnelManager";
import CloneEmpire from "./pages/CloneEmpire";
import ComponentShowcase from "./pages/ComponentShowcase";
import CreatorProfilePage from "./pages/CreatorProfilePage";
import Demos from "./pages/Demos";
import EmmaReset from "./pages/EmmaReset";
import EmmaResetSuccess from "./pages/EmmaResetSuccess";
import KingCamVault from "./pages/KingCamVault";
import MediaHubPage from "./pages/MediaHubPage";
import MotionFlyerAgent from "./pages/MotionFlyerAgent";
import CampaignVisualStudio from "./pages/CampaignVisualStudio";
import MusicLibraryAgent from "./pages/MusicLibraryAgent";
import Shop from "./pages/Shop";
// import SocialAutoposterAgent from "./pages/SocialAutoposterAgent"; // MERGED into SocialHub
import SocialHub from "./pages/SocialHub";
import OutreachCommandCenter from "./pages/OutreachCommandCenter";
import ForYouFeed from "./pages/ForYouFeed";
import VaultXFanLibrary from "./pages/VaultXFanLibrary";
import AIChatter from "./pages/AIChatter";
// SocialFactory, SocialPostingHub, PlatformWarRoom, KingConnectSocials, SocialMediaAudit — MERGED into SocialHub tabs
// import SocialFactory from "./pages/SocialFactory";
// import SocialPostingHub from "./pages/SocialPostingHub";
import SpatialComposer from "./pages/SpatialComposer";
import TestCheckout from "./pages/TestCheckout";
import VaultLiveControlRoom from "./pages/VaultLiveControlRoom";
import VaultLiveStream from "./pages/VaultLiveStream";
import VaultMarket from "./pages/VaultMarket";
import VaultXOnboarding from "./pages/VaultXOnboarding";
import VaultXStudio from "./pages/VaultXStudio";
import VaultXDrop from "./pages/VaultXDrop";
import VaultXTruthLibrary from "./pages/VaultXTruthLibrary";
import TrailerStudio from "./pages/TrailerStudio";
import VaultXDistribution from "@/pages/VaultXDistribution";
import VaultXAnalytics from "./pages/VaultXAnalytics";
import Waitlist from "./pages/Waitlist";
import AgeGate from "./components/AgeGate";
import PublicCreatorLanding from "./pages/PublicCreatorLanding";
import { DmcaPage, PrivacyPage, Statement2257Page, TermsPage } from "./pages/LegalPages";
import LirysMissedRevenue from "./pages/greatest-show/LirysMissedRevenue";
import MarielkaProfile from "./pages/greatest-show/MarielkaProfile";
import SubscribeSuccess from "./pages/greatest-show/SubscribeSuccess";
import CloneCommand from "./pages/king/CloneCommand";

import ContentCommand from "./pages/ContentCommand";
import MediaVault from "./pages/king/MediaVault";
import ChallengeStoryEngine from "./pages/king/ChallengeStoryEngine";
// import ChuuchCode from "./pages/ChuuchCode";
// import ChuuchEvents from "./pages/ChuuchEvents";
// import ShowPage from "./pages/ShowPage";
// import EpisodeDetailPage from "./pages/EpisodeDetailPage";
// import HollywoodShows from './pages/HollywoodShows';
// import HollywoodCreatorDashboard from './pages/HollywoodCreatorDashboard';
// import HollywoodStudio from './pages/HollywoodStudio';
// import HollywoodAcademy from './pages/HollywoodAcademy';
// import HollywoodChannel from './pages/HollywoodChannel';
// import HollywoodShow from './pages/HollywoodShow';
// import HollywoodEpisode from './pages/HollywoodEpisode';
// import CreatorVaultDominicana from './pages/CreatorVaultDominicana';
// import OperatorDashboard from "./pages/OperatorDashboard";
// import KingCamCommandCenter from "./pages/KingCamCommandCenter";
// import KingCamEpisodeTheater3D from "./pages/KingCamEpisodeTheater3D";
// import KingCamEmpireMap3D from "./pages/KingCamEmpireMap3D";
// import KingConnectSocials from "./pages/KingConnectSocials";
// import KingVaultRemixEngine from "./pages/KingVaultRemixEngine";
function Router() {
  const [location] = useLocation();
  const authPages = ["/login", "/register", "/signup"];
  const isAuthPage = authPages.some(p => location === p || location.startsWith(p + "?"));
  const isImmersiveCreatorWorld = ["/kingcam", "/kingcam/guide", "/king/clone-command", "/reshula24", "/creators/the-biggest-b", "/creators/luv-roxie", "/creators/reshula", "/creators/maily", "/creators/aderly", "/creators/diana", "/creators/leslie"].includes(location);
  return (
    <>
      {!isImmersiveCreatorWorld && <AppHeader />}
      <div className={isAuthPage || isImmersiveCreatorWorld ? "" : "pt-16"}>
        <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/__release"} component={ReleaseInfo} />
      <Route path={"/login"} component={Login} />
      <Route path={"/register"}>{() => { window.location.replace("/signup"); return null; }}</Route>
      <Route path={"/signup"} component={SignupPage} />
      <Route path={"/waitlist"} component={Waitlist} />
      <Route path={"/terms"} component={TermsPage} />
      <Route path={"/privacy"} component={PrivacyPage} />
      <Route path={"/dmca"} component={DmcaPage} />
      <Route path={"/2257"} component={Statement2257Page} />
      <Route path={"/dashboard"} component={CreatorHome} />
      <Route path={"/operator"} component={OperatorDashboard} />
      <Route path={"/flyer-generator"}>{() => { window.location.replace("/agents/motion-flyer-agent"); return null; }}</Route>
      <Route path={"/animated-flyer-studio"}>{() => { window.location.replace("/agents/motion-flyer-agent"); return null; }}</Route>
      <Route path={"/image-lab"}>{() => { window.location.replace("/king/content"); return null; }}</Route>
      <Route path={"/flyer-composer"}>{() => { window.location.replace("/agents/motion-flyer-agent"); return null; }}</Route>
      <Route path={"/flyer-design-studio"}>{() => { window.location.replace("/agents/motion-flyer-agent"); return null; }}</Route>
      <Route path={"/dayshift-doctor"} component={DayShiftDoctor} />
      <Route path={"/nurse"}>{() => { window.location.replace("/dashboard"); return null; }}</Route>
      <Route path={"/design-department"}>{() => { window.location.replace("/king/content"); return null; }}</Route>
      <Route path={"/whatsapp-content"} component={WhatsAppContentGenerator} />
      <Route path={"/king/whatsapp-bot"} component={WhatsAppBotDashboard} />
      <Route path={"/studio-slots"}>{() => { window.location.replace("/creator/video-studio"); return null; }}</Route>
      <Route path={"/content-dashboard"}>{() => { window.location.replace("/king/media-vault"); return null; }}</Route>
      <Route path={"/monetization"}>{() => { window.location.replace("/creator/earnings"); return null; }}</Route>
      <Route path={"/lead-capture"}>{() => { window.location.replace("/dashboard"); return null; }}</Route>
      <Route path={"/analytics"}>{() => { window.location.replace("/dashboard"); return null; }}</Route>
      <Route path={"/marketplace"} component={Marketplace} />
      <Route path={"/marketplace/create"} component={MarketplaceCreate} />
      <Route path={"/marketplace/manage"} component={MarketplaceManage} />
      <Route path={"/marketplace/analytics/:productId"} component={MarketplaceAnalytics} />
      <Route path={"/marketplace/:productId"} component={MarketplaceProduct} />
      <Route path={"/university"} component={University} />
      <Route path={"/learn"}>{() => { window.location.replace("/"); return null; }}</Route>
      <Route path={"/king/script-writer"} component={KingCamScriptWriter} />
      <Route path={"/king/engine"}>{() => { window.location.replace("/clone-empire-home"); return null; }}</Route>
      <Route path={"/emma-university"}>{() => { window.location.replace("/emma/network"); return null; }}</Route>
      <Route path={"/services"} component={Services} />
      <Route path={"/creator/subscription-tiers"} component={CreatorSubscriptionTiers} />
      <Route path={"/creator/:creatorId/protected-demo"}>{({ creatorId }: { creatorId: string }) => { window.location.replace(`/creator/${creatorId}`); return null; }}</Route>
      <Route path={"/my-subscriptions"}>{() => { window.location.replace("/creator/subscriptions"); return null; }}</Route>
      <Route path={"/creator"}>{() => { window.location.replace("/creator/video-studio"); return null; }}</Route>
      <Route path={"/creator/tools"}>{() => { window.location.replace("/creator/video-studio"); return null; }}</Route>
      <Route path={"/creator-tools"}>{() => { window.location.replace("/creator/video-studio"); return null; }}</Route>
      <Route path={"/creator/toolbox"}>{() => { window.location.replace("/creator/video-studio"); return null; }}</Route>
      <Route path={"/creator-toolbox"}>{() => { window.location.replace("/creator/video-studio"); return null; }}</Route>
      <Route path={"/creator/video-studio"} component={CreatorVideoStudio} />
      <Route path={"/studio/video"} component={VideoStudioTimelinePage} />
      <Route path={"/creator/caption-stage"} component={CaptionStage} />
      <Route path={"/creator-video-studio"}>{() => { window.location.replace("/creator/video-studio"); return null; }}</Route>
      <Route path={"/creator/subscriptions"} component={CreatorSubscriptions} />
      <Route path={"/creator/earnings"} component={CreatorEarnings} />
      <Route path={"/creator/analytics"} component={CreatorAnalyticsDashboard} />
       <Route path={"/creator-analytics"} component={CreatorAnalyticsDashboard} />
      <Route path={"/tools/viral-optimizer"} component={ViralOptimizer} />
      <Route path={"/ai-bot"} component={AIBot} />
      <Route path={"/adult-sales-bot"}>{() => { window.location.replace("/dashboard"); return null; }}</Route>
      <Route path={"/creator-management"} component={CreatorManagement} />
      <Route path={"/command-hub"}>{() => { window.location.replace("/dashboard"); return null; }}</Route>
      <Route path={"/command-center"}>{() => { window.location.replace("/dashboard"); return null; }}</Route>
      <Route path={"/onboard"}>{() => { window.location.replace("/creator/video-studio"); return null; }}</Route>
      <Route path={"/onboard/influencer"}>{() => { window.location.replace("/creator/video-studio"); return null; }}</Route>
      <Route path={"/onboard/creator"}>{() => { window.location.replace("/creator/video-studio"); return null; }}</Route>
      <Route path={"/influencer"} component={InfluencerDashboard} />
      <Route path="/social" component={SocialHub} />
      <Route path="/social-hub" component={SocialHub} />
      <Route path="/social-audit" component={SocialHub} />
      <Route path="/social-autoposter" component={SocialHub} />
      <Route path="/outreach" component={OutreachCommandCenter} />
      <Route path="/vaultx-challenges">{() => { window.location.replace("/vault-x"); return null; }}</Route>
      <Route path="/ai-agent-challenge" component={ChallengeStoryEngine} />
      <Route path="/challenges" component={ChallengeStoryEngine} />
      <Route path="/for-you" component={ForYouFeed} />
      <Route path="/ai-chatter" component={AIChatter} />



      <Route path={"/vaultlive"} component={VaultLiveSimple} />
      <Route path={"/vault-live"} component={VaultLiveSimple} />
      <Route path={"/live"} component={BrowseLive} />
      <Route path={"/stream/:id"} component={StreamView} />
      <Route path={"/join-vaultlive"} component={JoinVaultLive} />
      <Route path={"/control-room"}>{() => { window.location.replace("/dashboard"); return null; }}</Route>
      <Route path={"/subscribe/:creatorId"} component={FanSubscribe} />
      <Route path={"/subscription-success"} component={SubscriptionSuccess} />
      <Route path={"/emma"} component={EmmaHome} />
      <Route path={"/emma-empire"} component={EmmaEmpire} />
      <Route path="/chica" component={ChicaCockpit} />
      <Route path={"/emma/reset-dashboard"}>{() => { window.location.replace("/emma/network"); return null; }}</Route>
      <Route path={"/emma/reset"}>{() => { window.location.replace("/emma/network"); return null; }}</Route>
      <Route path={"/emma/network"} component={EmmaNetworkHome} />
      <Route path={"/king"}>{() => { window.location.replace("/dashboard"); return null; }}</Route>
          <Route path="/king/gem-center">{() => { window.location.replace("/king/content"); return null; }}</Route>
      <Route path={"/king/users"} component={KingUsers} />
      <Route path={"/king/demos"}>{() => { window.location.replace("/king/content"); return null; }}</Route>
      <Route path="/king/agent-live" component={AgentLive} />
      <Route path={"/king/presentation-builder"}>{() => { window.location.replace("/king/content"); return null; }}</Route>
      <Route path={"/presentation-builder"}>{() => { window.location.replace("/king/content"); return null; }}</Route>
      <Route path="/king/telegram-hub" component={TelegramMoneyHub} />
      <Route path="/telegram-hub" component={TelegramMoneyHub} />
      <Route path={"/king/backoffice"}>{() => { window.location.replace("/dashboard"); return null; }}</Route>
      <Route path="/king/command-center">{() => { window.location.replace("/king/content"); return null; }}</Route>
      <Route path="/king/episodes-3d">{() => { window.location.replace("/king/content"); return null; }}</Route>
      <Route path="/king/empire-3d">{() => { window.location.replace("/dashboard"); return null; }}</Route>
      <Route path="/king/connect-socials">{() => { window.location.replace("/social-hub"); return null; }}</Route>
      <Route path="/king/vault-remix">{() => { window.location.replace("/king/content"); return null; }}</Route>
      <Route path="/king/empire">{() => { window.location.replace("/dashboard"); return null; }}</Route>
      <Route path="/king/money-mission" component={KingMoneyMission} />
      <Route path="/king/life">{() => { window.location.replace("/dashboard"); return null; }}</Route>
      <Route path="/agents" component={AgentRoster} />
      <Route path="/hire" component={AgentRoster} />
      <Route path={"/king/emma"}>{() => { window.location.replace("/dashboard"); return null; }}</Route>
      <Route path={"/king/video-editor"}>{() => { window.location.replace("/vault-x/studio"); return null; }}</Route>
      <Route path="/king/script-director" component={ScriptDirectorPage} />
          <Route path="/king/import">{() => { window.location.replace("/king/media-vault"); return null; }}</Route>
          <Route path="/king/gallery">{() => { window.location.replace("/king/media-vault"); return null; }}</Route>
      <Route path="/king/music-composer">{() => { window.location.replace("/king/media-vault"); return null; }}</Route>
      <Route path={"/music-library"}>{() => { window.location.replace("/king/media-vault"); return null; }}</Route>
      <Route path={"/artist/storefront"}>{() => { window.location.replace("/creator/video-studio"); return null; }}</Route>
      <Route path="/king/dubbing" component={DubbingAI} />
      <Route path="/business-cards">{() => { window.location.replace("/king/content"); return null; }}</Route>
      <Route path="/business-cards/editor">{() => { window.location.replace("/king/content"); return null; }}</Route>
      <Route path="/business-cards/editor/:cardId">{() => { window.location.replace("/king/content"); return null; }}</Route>
      <Route path="/business-cards/ai-designer">{() => { window.location.replace("/king/content"); return null; }}</Route>
      <Route path="/king/hollywood-ai" component={HollywoodReplacement} />
          <Route path="/king/platform-war-room">{() => { window.location.replace("/social-hub"); return null; }}</Route>
          <Route path="/king/empire-verticals">{() => { window.location.replace("/dashboard"); return null; }}</Route>
      <Route path={"/king/video-editor/:projectId"}>{() => { window.location.replace("/vault-x/studio"); return null; }}</Route>
      <Route path={"/vault-pay"}>{() => { window.location.replace("/vault-x/studio"); return null; }}</Route>
      <Route path={"/hollywood-replacement"} component={HollywoodReplacement} />
      <Route path={"/proof-gate"}>{() => { window.location.replace("/dashboard"); return null; }}</Route>
      <Route path={"/dominican"} component={DominicanSector} />
      <Route path={"/guia"} component={GuiaCreador} />
      <Route path={"/vault-guardian"}>{() => { window.location.replace("/vault-x"); return null; }}</Route>
      <Route path={"/vault-remix"}>{() => { window.location.replace("/vault-x/studio"); return null; }}</Route>
      <Route path={"/video-lab"}>{() => { window.location.replace("/creator/video-studio"); return null; }}</Route>
      <Route path={"/video-lab-pro"}>{() => { window.location.replace("/creator/video-studio"); return null; }}</Route>
      <Route path={"/video-studio"}>{() => { window.location.replace("/creator/video-studio"); return null; }}</Route>
      <Route path={"/video-production-studio"}>{() => { window.location.replace("/creator/video-studio"); return null; }}</Route>
      <Route path={"/vault-x"} component={VaultX} />
      <Route path={"/culture-selection"}>{() => { window.location.replace("/dashboard"); return null; }}</Route>
      <Route path={"/thumbnail-generator"}>{() => { window.location.replace("/king/content"); return null; }}</Route>
      <Route path={"/admin/payouts"} component={AdminPayouts} />
      <Route path={"/admin/manual-payments"} component={AdminManualPayments} />
      <Route path={"/admin/tips"} component={AdminTips} />
      <Route path={"/podcast-studio"}>{() => { window.location.replace("/king/media-vault"); return null; }}</Route>
      <Route path={"/podcasting"}>{() => { window.location.replace("/king/media-vault"); return null; }}</Route>
      <Route path={"/launch-trailer-studio"}>{() => { window.location.replace("/trailer-maker"); return null; }}</Route>
      <Route path={"/god-mode"}>{() => { window.location.replace("/king/content"); return null; }}</Route>
      <Route path={"/king/god-mode"}>{() => { window.location.replace("/king/content"); return null; }}</Route>
      <Route path={"/shows/:slug/episodes/:episodeId"}>{({ slug }: { slug: string }) => { window.location.replace(`/shows/${slug}`); return null; }}</Route>
      <Route path={"/shows/:slug"} component={ShowPage} />
      {/* /social-audit merged into SocialHub */}
      <Route path={"/performance-insights"} component={PerformanceInsights} />
      <Route path={"/live-demo"}>{() => { window.location.replace("/dashboard"); return null; }}</Route>
      <Route path={"/recruiter"} component={RecruiterDashboard} />
      <Route path={"/payout-setup"} component={PayoutSetup} />
      <Route path={"/telegram-setup"} component={TelegramSetup} />
      <Route path={"/empire-command"} component={AgentCommand} />
      <Route path={"/owner-control"} component={OwnerControl} />
      <Route path={"/owner-status"} component={OwnerStatus} />
      {/* Consent is confirmed for the Founding Creator roster. These aliases preserve legacy links while routing into their real CreatorVault worlds. */}
      <Route path={"/creators"} component={FoundingCreatorsRoster} />
      <Route path={"/reshula24"} component={ReshulaProfile} />
      <Route path={"/creators/reshula"} component={ReshulaWorld} />
      <Route path={"/creators/maily"} component={MailyWorld} />
      <Route path={"/creators/aderly"} component={AdyWorld} />
      <Route path={"/creators/diana"} component={DianaWorld} />
      <Route path={"/creators/leslie"} component={LeslieWorld} />
      <Route path={"/creators/the-biggest-b"} component={BiggestBWorld} />
      <Route path={"/creators/luv-roxie"} component={BiggestBWorld} />
      <Route path={"/creators/:creatorSlug"} component={FoundingCreatorPage} />
      <Route path={"/greatest-show"}>{() => { window.location.replace("/creators"); return null; }}</Route>
      <Route path={"/greatest-show-studio"}>{() => { window.location.replace("/creator/video-studio"); return null; }}</Route>
      <Route path={"/greatest-show/maily"}>{() => { window.location.replace("/creators/maily"); return null; }}</Route>
      <Route path={"/greatest-show/diana"}>{() => { window.location.replace("/creators/diana"); return null; }}</Route>
      <Route path={"/greatest-show/emma"}>{() => { window.location.replace("/creators/reshula"); return null; }}</Route>
      <Route path={"/greatest-show/thebiggestb"}>{() => { window.location.replace("/creators/the-biggest-b"); return null; }}</Route>
      <Route path={"/greatest-show/delbania"}>{() => { window.location.replace("/creators/delbania"); return null; }}</Route>
      <Route path={"/greatest-show/aderly"}>{() => { window.location.replace("/creators/aderly"); return null; }}</Route>
      <Route path={"/greatest-show/canisha"}>{() => { window.location.replace("/creators/canisha"); return null; }}</Route>
      <Route path={"/greatest-show/luvroxie"}>{() => { window.location.replace("/creators/luv-roxie"); return null; }}</Route>
      <Route path={"/greatest-show/lirys"}>{() => { window.location.replace("/creators/lirys"); return null; }}</Route>
      <Route path={"/greatest-show/leslie"}>{() => { window.location.replace("/creators/leslie"); return null; }}</Route>
      <Route path={"/greatest-show/fitness"}>{() => { window.location.replace("/"); return null; }}</Route>
      <Route path={"/greatest-show/pole"}>{() => { window.location.replace("/"); return null; }}</Route>
      <Route path={"/greatest-show/lifestyle"}>{() => { window.location.replace("/"); return null; }}</Route>
      <Route path={"/greatest-show/dance"}>{() => { window.location.replace("/"); return null; }}</Route>
      <Route path={"/greatest-show/adult"}>{() => { window.location.replace("/"); return null; }}</Route>
      <Route path={"/greatest-show/apply"}>{() => { window.location.replace("/"); return null; }}</Route>
      <Route path={"/greatest-show/subscribe"}>{() => { window.location.replace("/"); return null; }}</Route>
      <Route path={"/king/flyer-generator"}>{() => { window.location.replace("/agents/motion-flyer-agent"); return null; }}</Route>
      <Route path={"/king/flyer-design-studio"}>{() => { window.location.replace("/agents/motion-flyer-agent"); return null; }}</Route>
      <Route path={"/king/video-lab"}>{() => { window.location.replace("/creator/video-studio"); return null; }}</Route>
      <Route path={"/king/analytics"}>{() => { window.location.replace("/dashboard"); return null; }}</Route>
      <Route path={"/king/content"} component={KingContent} />
      <Route path={"/king/clone-command"} component={KingCamClone} />
      <Route path={"/kingcam"} component={KingCamProfile} />
      <Route path={"/kingcam/guide"} component={KingCamGuide} />
      <Route path={"/king/waitlist"} component={KingWaitlist} />
      {/* <Route path={"/king/launch-command"} component={LaunchCommand} /> */}
      <Route path="/king/empire-doc">{() => { window.location.replace("/dashboard"); return null; }}</Route>
      <Route path={"/nfc-cards"}>{() => { window.location.replace("/king/content"); return null; }}</Route>
      <Route path={"/empire-brain"}>{() => { window.location.replace("/dashboard"); return null; }}</Route>
      <Route path={"/empire-brain-dashboard"}>{() => { window.location.replace("/dashboard"); return null; }}</Route>
      <Route path={"/empire-brain-rules"}>{() => { window.location.replace("/dashboard"); return null; }}</Route>
      <Route path={"/empire-state"}>{() => { window.location.replace("/dashboard"); return null; }}</Route>
      <Route path={"/agent-tracker"}>{() => { window.location.replace("/dashboard"); return null; }}</Route>
      <Route path={"/emma-ai-agents"}>{() => { window.location.replace("/emma/network"); return null; }}</Route>
      <Route path={"/empire-brain-showrunner"}>{() => { window.location.replace("/dashboard"); return null; }}</Route>
      <Route path={"/apparel-lab"}>{() => { window.location.replace("/king/content"); return null; }}</Route>
      <Route path={"/mark-cuban-agent"} component={MarkCubanAgent} />
      <Route path={"/real-estate-empire"}>{() => { window.location.replace("/dashboard"); return null; }}</Route>
      <Route path={"/viral-optimizer"}>{() => { window.location.replace("/social-hub"); return null; }}</Route>
      <Route path={"/vertical-pack"}>{() => { window.location.replace("/king/content"); return null; }}</Route>
      <Route path={"/brand-deals"} component={BrandDeals} />
      <Route path={"/subscriptions"}>{() => { window.location.replace("/creator/subscriptions"); return null; }}</Route>
      {/* <Route path={"/feed"} component={FeedPage} /> */}
      <Route path={"/explore"}>{() => { window.location.replace("/dashboard"); return null; }}</Route>
      <Route path={"/profile/edit"} component={EditProfile} />
      <Route path={"/profile/:username"} component={PublicProfile} />
      <Route path="/follow-list/:userId/:type">{() => { window.location.replace("/dashboard"); return null; }}</Route>
      <Route path={"/notifications"}>{() => { window.location.replace("/dashboard"); return null; }}</Route>
      <Route path={"/messages"} component={Messages} />
      <Route path={"/messages/:conversationId"} component={MessageThread} />
      <Route path={"/onboarding"}>{() => { window.location.replace("/creator/video-studio"); return null; }}</Route>
      <Route path={"/command-hub-v2"}>{() => { window.location.replace("/dashboard"); return null; }}</Route>
      <Route path={"/owner-cockpit"}>{() => { window.location.replace("/dashboard"); return null; }}</Route>
      <Route path={"/owner-cockpit/chicas-empire"}>{() => { window.location.replace("/dashboard"); return null; }}</Route>
      <Route path={"/presentation-empire"}>{() => { window.location.replace("/dashboard"); return null; }}</Route>
      <Route path={"/owner-cockpit/presentation-empire"}>{() => { window.location.replace("/dashboard"); return null; }}</Route>
      <Route path={"/owner-cockpit/recruitment"}>{() => { window.location.replace("/dashboard"); return null; }}</Route>
      <Route path={"/owner-cockpit/espionage"}>{() => { window.location.replace("/dashboard"); return null; }}</Route>
      <Route path={"/owner-cockpit/ai-empire"}>{() => { window.location.replace("/dashboard"); return null; }}</Route>
      <Route path={"/owner-cockpit/apple-queue"}>{() => { window.location.replace("/dashboard"); return null; }}</Route>
      <Route path="/empire-cockpit-v3">{() => { window.location.replace("/dashboard"); return null; }}</Route>
              <Route path="/empire-cockpit-v2">{() => { window.location.replace("/dashboard"); return null; }}</Route>
      <Route path={"/kingcam-clone"}>{() => { window.location.replace("/clone-empire-home"); return null; }}</Route>
      <Route path={"/kingcam-demos"}>{() => { window.location.replace("/king/content"); return null; }}</Route>
      <Route path={"/kingcam-tours"}>{() => { window.location.replace("/king/content"); return null; }}</Route>
      <Route path={"/kingcam-showcase"}>{() => { window.location.replace("/king/content"); return null; }}</Route>
      <Route path={"/smart-album"}>{() => { window.location.replace("/king/content"); return null; }}</Route>
      <Route path={"/vault-snap"}>{() => { window.location.replace("/vault-x/studio"); return null; }}</Route>
      <Route path={"/vault-pass"}>{() => { window.location.replace("/vault-x/studio"); return null; }}</Route>
      <Route path={"/vault-drop"}>{() => { window.location.replace("/vault-x/studio"); return null; }}</Route>
      <Route path={"/vault-analytics"}>{() => { window.location.replace("/dashboard"); return null; }}</Route>
       <Route path={"/vaultspace-dashboard"}>{() => { window.location.replace("/dashboard"); return null; }}</Route>
      <Route path={"/vault-moment"}>{() => { window.location.replace("/vault-x/studio"); return null; }}</Route>
      <Route path={"/vault-rise"}>{() => { window.location.replace("/vault-x/studio"); return null; }}</Route>
      <Route path={"/vault-culture"}>{() => { window.location.replace("/vault-x/studio"); return null; }}</Route>
      <Route path="/hollywood-shows">{() => { window.location.replace("/creator/video-studio"); return null; }}</Route>
      <Route path="/hollywood-creator-dashboard">{() => { window.location.replace("/dashboard"); return null; }}</Route>
      <Route path="/hollywood-studio">{() => { window.location.replace("/creator/video-studio"); return null; }}</Route>
      <Route path="/hollywood-academy">{() => { window.location.replace("/university"); return null; }}</Route>
      <Route path="/hollywood/channel/:creatorId">{() => { window.location.replace("/dashboard"); return null; }}</Route>
      <Route path="/hollywood/episode/:episodeId">{() => { window.location.replace("/creator/video-studio"); return null; }}</Route>
      <Route path="/hollywood/:slug">{() => { window.location.replace("/creator/video-studio"); return null; }}</Route>
      <Route path={"/font-library"}>{() => { window.location.replace("/king/content"); return null; }}</Route>
            <Route path={"/recruiter-dashboard"} component={RecruiterDashboard} />
            <Route path={"/dominicana"}>{() => { window.location.replace("/vault-x/studio"); return null; }}</Route>
      <Route path="/chuuch" component={Chuuch} />
      <Route path="/chuuch/elders/:slug" component={ChuuchElders} />
      <Route path="/chuuch/elders" component={ChuuchElders} />
      <Route path="/chuuch/archive/:slug" component={ChuuchArchive} />
      <Route path="/chuuch/archive" component={ChuuchArchive} />
      <Route path="/chuuch/teaching/:slug" component={ChuuchTeaching} />
      <Route path="/chuuch/teaching" component={ChuuchTeaching} />
      <Route path="/chuuch/media" component={ChuuchMedia} />
      <Route path="/chuuch/merch" component={ChuuchMerch} />
      <Route path="/chuuch/transition" component={ChuuchTransition} />
      {/* <Route path="/chuuch/members" component={ChuuchMembersPage} /> */}
      <Route path="/chuuch/code" component={ChuuchCode} />
      <Route path="/chuuch/events" component={ChuuchEvents} />
        <Route path="/loyalty-command" component={ChicaLoyaltyCommand} />
        <Route path="/my-loyalty" component={MyLoyaltyPortal} />
      <Route path="/agents/approvals" component={AgentApprovalInbox} />
      <Route path="/agents/command-tower" component={AgentCommandTower} />
      <Route path="/music/album-cover">{() => { window.location.replace("/king/content"); return null; }}</Route>
      <Route path="/mi-panel/bcb-panel" component={BCBPanel} />
      <Route path="/bots/monetization" component={BotMonetizationDashboard} />
      <Route path="/chica/funnels" component={ChicaFunnelManager} />
      <Route path="/clone-empire-home" component={CloneEmpire} />
      <Route path="/clone/render-studio">{() => { window.location.replace("/clone-empire-home"); return null; }}</Route>
      <Route path="/_dev/components" component={ComponentShowcase} />
      <Route path="/creator/profile-page" component={CreatorProfilePage} />
      <Route path="/vault-ayiti">{() => { window.location.replace("/vault-x/studio"); return null; }}</Route>
      <Route path="/mi-panel/delbania-panel">{() => { window.location.replace("/creator/video-studio"); return null; }}</Route>
      <Route path="/demos-home" component={Demos} />
      <Route path="/emma/reset-home" component={EmmaReset} />
      <Route path="/emma/reset-success" component={EmmaResetSuccess} />
      <Route path="/flyer-studio-v2">{() => { window.location.replace("/agents/motion-flyer-agent"); return null; }}</Route>
      <Route path="/funnels">{() => { window.location.replace("/dashboard"); return null; }}</Route>
      <Route path="/sector/haiti">{() => { window.location.replace("/dashboard"); return null; }}</Route>
      <Route path="/kingcam/vault" component={KingCamVault} />
      <Route path="/studio/lipsync">{() => { window.location.replace("/creator/video-studio"); return null; }}</Route>
      <Route path="/mi-panel/marielka-dashboard">{() => { window.location.replace("/creator/video-studio"); return null; }}</Route>
      <Route path="/media/hub" component={MediaHubPage} />
      <Route path="/agents/motion-flyer-agent" component={MotionFlyerAgent} />
      <Route path="/king/campaign-visual" component={CampaignVisualStudio} />
      <Route path="/king/campaign-visuals">{() => { window.location.replace("/king/campaign-visual"); return null; }}</Route>
      <Route path="/music/cover-studio">{() => { window.location.replace("/king/content"); return null; }}</Route>
      <Route path="/agents/music-library-agent" component={MusicLibraryAgent} />
      <Route path="/oauth/social/callback">{() => { window.location.replace("/social"); return null; }}</Route>
      <Route path="/ops/status">{() => { window.location.replace("/dashboard"); return null; }}</Route>
      <Route path="/podcasting-home">{() => { window.location.replace("/king/media-vault"); return null; }}</Route>
      <Route path="/realgpt/dashboard">{() => { window.location.replace("/dashboard"); return null; }}</Route>
      <Route path="/shop" component={Shop} />
      {/* social-autoposter-agent, factory, posting-hub merged into /social-hub */}
      <Route path="/social/factory" component={SocialHub} />
      <Route path="/social/posting-hub" component={SocialHub} />
      <Route path="/tools/spatial-composer" component={SpatialComposer} />
      <Route path="/subscription/success">{() => { window.location.replace("/creator/subscriptions"); return null; }}</Route>
      <Route path="/_dev/test-checkout" component={TestCheckout} />
      <Route path="/university/enroll-success">{() => { window.location.replace("/university"); return null; }}</Route>
      <Route path="/vault/cut">{() => { window.location.replace("/vault-x/studio"); return null; }}</Route>
      <Route path="/vaultlive/control-room" component={VaultLiveControlRoom} />
      <Route path="/vaultlive/stream" component={VaultLiveStream} />
      <Route path="/vault-market-home" component={VaultMarket} />
      <Route path="/vaultx/onboarding" component={VaultXOnboarding} />
      {/* Canonical Body Cinema / Drop Route */}
      <Route path="/vault-x/studio" component={VaultXDrop} />

      {/* Body Cinema legacy aliases mapped safely */}
      <Route path="/vaultx/drop">{() => { window.location.replace("/vault-x/studio"); return null; }}</Route>
      <Route path="/drop">{() => { window.location.replace("/vault-x/studio"); return null; }}</Route>
      <Route path="/vaultx/studio">{() => { window.location.replace("/vault-x/studio"); return null; }}</Route>
      <Route path="/body-cinema">{() => { window.location.replace("/vault-x/studio"); return null; }}</Route>
      <Route path="/vaultx/studio-advanced">{() => { window.location.replace("/vault-x/studio"); return null; }}</Route>

      <Route path="/vaultx/trailers" component={TrailerStudio} />
      <Route path="/trailer-maker" component={TrailerStudio} />
      <Route path="/vault-x/trailers" component={TrailerStudio} />
      <Route path="/trailers" component={TrailerStudio} />
      <Route path="/vaultx/distribution" component={VaultXDistribution} />
      <Route path="/vault-x/library/:jobId" component={VaultXTruthLibrary} />
      <Route path="/vault-x/editor">{() => { window.location.replace("/vault-x/studio"); return null; }}</Route>
      <Route path="/vaultx/editor">{() => { window.location.replace("/vault-x/studio"); return null; }}</Route>
      <Route path="/vaultx/capcut">{() => { window.location.replace("/vault-x/studio"); return null; }}</Route>
      <Route path="/adult-editor">{() => { window.location.replace("/vault-x/studio"); return null; }}</Route>
      <Route path="/creator/editor">{() => { window.location.replace("/vault-x/studio"); return null; }}</Route>
      <Route path="/creator/workspace" component={CreatorWorkspace} />
      <Route path={"/creator/:handle"} component={PublicCreatorLanding} />
      <Route path="/vault-x/analytics" component={VaultXAnalytics} />
      <Route path="/vault-x/fan-library" component={VaultXFanLibrary} />
      <Route path="/vaultx/video-editor/:projectId">{() => { window.location.replace("/vault-x/studio"); return null; }}</Route>
      <Route path="/vaultx/video-editor">{() => { window.location.replace("/vault-x/studio"); return null; }}</Route>
      {/* Redirect aliases for OwnerCockpit and legacy links */}
      <Route path="/vaultx" component={VaultX} />
      <Route path="/vaultx-video-editor">{() => { window.location.replace("/vault-x/studio"); return null; }}</Route>
      <Route path="/video-os">{() => { window.location.replace("/vault-x/studio"); return null; }}</Route>
      <Route path="/waitlist" component={Waitlist} />
      <Route path="/greatest-show/lirys-missed-revenue">{() => { window.location.replace("/"); return null; }}</Route>
      <Route path="/greatest-show/marielka-profile">{() => { window.location.replace("/"); return null; }}</Route>
      <Route path="/greatest-show/subscribe-success">{() => { window.location.replace("/"); return null; }}</Route>
      <Route path="/king/clone-command">{() => { window.location.replace("/clone-empire-home"); return null; }}</Route>
      <Route path="/clone/command-center">{() => { window.location.replace("/clone-empire-home"); return null; }}</Route>
      <Route path="/clone">{() => { window.location.replace("/clone-empire-home"); return null; }}</Route>
      <Route path="/king/clone-studio">{() => { window.location.replace("/clone-empire-home"); return null; }}</Route>
      <Route path="/king/clone-training-lab">{() => { window.location.replace("/clone-empire-home"); return null; }}</Route>
      <Route path="/king/media-vault" component={KingCamVault} />
      <Route path="/king/challenge-story" component={ChallengeStoryEngine} />
      <Route path="/king/challenge" component={ChallengeStoryEngine} />
      <Route path="/tools/viral-optimizer-v2">{() => { window.location.replace("/social-hub"); return null; }}</Route>
      <Route path="/videoeditor/vaultx">{() => { window.location.replace("/vault-x/studio"); return null; }}</Route>
      <Route path="/videoeditor/vaultx-projects">{() => { window.location.replace("/vault-x/studio"); return null; }}</Route>
      <Route component={NotFound} />
      </Switch>
      </div>
    </>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="dark"
      >
        <TooltipProvider>
          <AuthProvider>
            <CreatorModeProvider>
              <AgeGate />
              <Router />
            </CreatorModeProvider>
          </AuthProvider>
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
