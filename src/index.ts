/**
 * DYAD — Human Relationship Intelligence Studio
 * Main Index Module & Architecture Exports
 */

// 1. Data Types
export * from './types/database';

// 2. Data Access Layers
export {
  getPublishedProducts,
  sanitizePublicProducts,
  VERIFIED_STUDIO_PRODUCTS,
} from './lib/products';

export {
  getAllStudioProducts,
  getStudioProductById,
  createStudioProduct,
  updateStudioProduct,
  deleteStudioProduct,
  reorderStudioProducts,
} from './lib/studio-products';

export {
  getSupabaseClient,
  getServerSupabaseClient,
} from './lib/supabase';

export {
  verifyAdminSession,
  isAuthorizedAdminEmail,
  AUTHORIZED_ADMIN_EMAILS,
} from './lib/auth';

export {
  saveScreenshot,
  listMediaAssets,
  deleteMediaAsset,
} from './lib/storage';

// 3. Core UI & Section Components
export { Header } from './components/sections/Header';
export { Hero } from './components/sections/Hero';
export { Studio } from './components/sections/Studio';
export { Methodology } from './components/sections/Methodology';
export { Expertise } from './components/sections/Expertise';
export { Products } from './components/sections/Products';
export { ScientificCommitment } from './components/sections/ScientificCommitment';
export { Journal } from './components/sections/Journal';
export { Contact } from './components/sections/Contact';
export { Footer } from './components/sections/Footer';

// 4. Studio & Mockup Components
export { IPhoneMockup } from './components/iphone-mockup/IPhoneMockup';
export { IPhonePreview } from './components/studio/IPhonePreview';
export { StudioLayout } from './components/studio/StudioLayout';
export { ProductForm } from './components/studio/ProductForm';
export { ConfirmModal } from './components/studio/ConfirmModal';
