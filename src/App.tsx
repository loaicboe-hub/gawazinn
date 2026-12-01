import React, { Suspense, lazy, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { Toast } from './components/layout/Toast';
import { SeoHead } from './components/common/SeoHead';
import { IntroSplashScreen } from './components/intro/IntroSplashScreen';
import { SplashHome } from './components/home/SplashHome';
import { NotFoundView } from './components/common/NotFoundView';
import { AuthModal } from './components/modals/AuthModal';
import { FinishingQuoteModal } from './components/modals/FinishingQuoteModal';
import { WeddingBookingModal } from './components/modals/WeddingBookingModal';
import { ProductDetailModal } from './components/modals/ProductDetailModal';
import { InstallmentModal } from './components/modals/InstallmentModal';
import { SupportModal } from './components/modals/SupportModal';
import { SponsorModal } from './components/modals/SponsorModal';
import { ProductCompareModal } from './components/modals/ProductCompareModal';
import { CartDrawer } from './components/cart/CartDrawer';
import type { Product } from './types';

const FinishingView = lazy(() =>
  import('./components/finishing/FinishingView').then((m) => ({ default: m.FinishingView })),
);
const GroomView = lazy(() =>
  import('./components/groom/GroomView').then((m) => ({ default: m.GroomView })),
);
const BrideView = lazy(() =>
  import('./components/bride/BrideView').then((m) => ({ default: m.BrideView })),
);
const WeddingPlannerView = lazy(() =>
  import('./components/wedding/WeddingPlannerView').then((m) => ({
    default: m.WeddingPlannerView,
  })),
);
const FinancingView = lazy(() =>
  import('./components/financing/FinancingView').then((m) => ({ default: m.FinancingView })),
);
const SocialSupportView = lazy(() =>
  import('./components/social/SocialSupportView').then((m) => ({ default: m.SocialSupportView })),
);
const VendorDirectoryView = lazy(() =>
  import('./components/vendors/VendorDirectoryView').then((m) => ({
    default: m.VendorDirectoryView,
  })),
);
const VendorProfileView = lazy(() =>
  import('./components/vendors/VendorProfileView').then((m) => ({
    default: m.VendorProfileView,
  })),
);
const VendorPortalView = lazy(() =>
  import('./components/vendors/VendorPortalView').then((m) => ({
    default: m.VendorPortalView,
  })),
);
const CustomerPortalView = lazy(() =>
  import('./components/customer/CustomerPortalView').then((m) => ({
    default: m.CustomerPortalView,
  })),
);
const AdminDashboardView = lazy(() =>
  import('./components/admin/AdminDashboardView').then((m) => ({
    default: m.AdminDashboardView,
  })),
);
const MyGawazInnHubView = lazy(() =>
  import('./components/workspace/MyGawazInnHubView').then((m) => ({
    default: m.MyGawazInnHubView,
  })),
);
const ProductsEncyclopediaView = lazy(() =>
  import('./components/products/ProductsEncyclopediaView').then((m) => ({
    default: m.ProductsEncyclopediaView,
  })),
);
const ProductCompareView = lazy(() =>
  import('./components/products/ProductCompareView').then((m) => ({
    default: m.ProductCompareView,
  })),
);
const ProductDetailPageView = lazy(() =>
  import('./components/products/ProductDetailPageView').then((m) => ({
    default: m.ProductDetailPageView,
  })),
);
const ShoppingListsView = lazy(() =>
  import('./components/products/ShoppingListsView').then((m) => ({
    default: m.ShoppingListsView,
  })),
);

const RouteLoadingFallback: React.FC = () => {
  const { language } = useApp();
  return (
    <div className="min-h-[50vh] flex flex-col items-center justify-center gap-3 px-4 py-16">
      <div className="w-10 h-10 rounded-full border-4 border-[#FDE8ED] border-t-[#D91B3E] animate-spin" />
      <p className="text-xs font-bold text-[#B31331]">
        {language === 'ar' ? 'جاري تحميل القسم...' : 'Loading section...'}
      </p>
    </div>
  );
};

const MainContent: React.FC = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [compareModalOpen, setCompareModalOpen] = useState(false);
  const [productsToCompare, setProductsToCompare] = useState<Product[]>([]);

  const handleOpenCompare = (prods: Product[]) => {
    setProductsToCompare(prods);
    setCompareModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-white text-[#2A1D20] selection:bg-[#D91B3E]/20 selection:text-[#D91B3E]">
      <SeoHead />

      {/* 5-Second Wedding Intro Splash Screen */}
      <IntroSplashScreen />

      {/* Universal Wedding Header */}
      <Header onOpenCart={() => setIsCartOpen(true)} />

      {/* Main Content Area with React Router Routes */}
      <main className="flex-1">
        <Suspense fallback={<RouteLoadingFallback />}>
          <Routes>
            <Route path="/" element={<SplashHome />} />
            <Route path="/finishing" element={<FinishingView />} />
            <Route path="/groom" element={<GroomView onOpenCompare={handleOpenCompare} />} />
            <Route path="/products" element={<ProductsEncyclopediaView />} />
            <Route path="/products/compare" element={<ProductCompareView />} />
            <Route path="/products/:idOrSlug" element={<ProductDetailPageView />} />
            <Route path="/my/shopping-lists" element={<ShoppingListsView />} />
            <Route path="/bride" element={<BrideView />} />
            <Route path="/wedding" element={<WeddingPlannerView />} />
            <Route path="/installments" element={<FinancingView />} />
            <Route path="/social-support" element={<SocialSupportView />} />
            <Route path="/vendors" element={<VendorDirectoryView />} />
            <Route path="/vendors/:slug" element={<VendorProfileView />} />
            <Route path="/vendor" element={<VendorPortalView />} />
            <Route
              path="/my/workspace"
              element={<MyGawazInnHubView onOpenCart={() => setIsCartOpen(true)} />}
            />
            <Route
              path="/portal"
              element={<CustomerPortalView onOpenCart={() => setIsCartOpen(true)} />}
            />
            <Route path="/admin" element={<AdminDashboardView />} />
            <Route path="*" element={<NotFoundView />} />
          </Routes>
        </Suspense>
      </main>

      {/* Universal Wedding Footer */}
      <Footer />

      {/* Modals & Slide-out Drawers */}
      <AuthModal />
      <FinishingQuoteModal />
      <WeddingBookingModal />
      <ProductDetailModal />
      <InstallmentModal />
      <SupportModal />
      <SponsorModal />
      <ProductCompareModal
        isOpen={compareModalOpen}
        onClose={() => setCompareModalOpen(false)}
        productsToCompare={productsToCompare}
      />
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />

      {/* Floating Animated Toast */}
      <Toast />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}
