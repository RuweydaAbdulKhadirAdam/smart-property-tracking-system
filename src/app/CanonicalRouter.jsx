import { Routes, Route, Navigate } from 'react-router-dom';
import HomePage from '../pages/public/HomePage.jsx';
import CheckDevicePage from '../pages/public/CheckDevicePage.jsx';
import ReportFoundPage from '../pages/public/ReportFoundPage.jsx';
import LoginPage from '../pages/auth/LoginPage.jsx';
import RegisterPage from '../pages/auth/RegisterPage.jsx';
import RegisterShopkeeperPage from '../pages/auth/RegisterShopkeeperPage.jsx';
import UserDashboard from '../pages/user/UserDashboard.jsx';
import ShopkeeperDashboard from '../pages/shopkeeper/ShopkeeperDashboard.jsx';
import PoliceDashboard from '../pages/police/PoliceDashboard.jsx';
import RegisterProperty from '../pages/user/RegisterProperty.jsx';
import ReportProperty from '../pages/user/ReportProperty.jsx';
import MyProperties from '../pages/user/MyProperties.jsx';
import PropertyDetails from '../pages/user/PropertyDetails.jsx';
import MyReports from '../pages/user/MyReports.jsx';
import Notifications from '../pages/user/Notifications.jsx';
import UserProfile from '../pages/user/Profile.jsx';
import Transactions from '../pages/user/Transactions.jsx';
import ShopkeeperPurchases from '../pages/shopkeeper/Purchases.jsx';
import ShopkeeperEncounters from '../pages/shopkeeper/Encounters.jsx';
import ShopkeeperNotifications from '../pages/shopkeeper/Notifications.jsx';
import ShopkeeperProfile from '../pages/shopkeeper/Profile.jsx';
import PoliceReports from '../pages/police/Cases.jsx';
import PoliceRecovered from '../pages/police/RecoveredProperties.jsx';
import PoliceNotifications from '../pages/police/Notifications.jsx';
import PoliceProfile from '../pages/police/Profile.jsx';
import WorkspacePlaceholder from '../components/WorkspacePlaceholder.jsx';
import NotFoundPage from '../pages/errors/NotFoundPage.jsx';

export default function CanonicalRouter() {
  return <Routes>
    <Route path="/" element={<HomePage />} /><Route path="/check-device" element={<CheckDevicePage />} /><Route path="/check" element={<CheckDevicePage />} />
    <Route path="/about" element={<Navigate to="/#about" replace />} /><Route path="/how-it-works" element={<Navigate to="/#how-it-works" replace />} /><Route path="/contact" element={<Navigate to="/#contact" replace />} /><Route path="/report-found" element={<ReportFoundPage />} />
    <Route path="/login" element={<LoginPage />} /><Route path="/register" element={<RegisterPage />} /><Route path="/register-shopkeeper" element={<RegisterShopkeeperPage />} />
    <Route path="/user/dashboard" element={<UserDashboard />} /><Route path="/dashboard/user" element={<Navigate to="/user/dashboard" replace />} />
    <Route path="/shopkeeper/dashboard" element={<ShopkeeperDashboard role="SHOPKEEPER" />} /><Route path="/dashboard/shopkeeper" element={<Navigate to="/shopkeeper/dashboard" replace />} />
    <Route path="/police/dashboard" element={<PoliceDashboard role="POLICE" />} /><Route path="/dashboard/police" element={<Navigate to="/police/dashboard" replace />} />
    <Route path="/user/properties/register" element={<RegisterProperty />} /><Route path="/user/properties" element={<MyProperties />} /><Route path="/properties" element={<Navigate to="/user/properties" replace />} /><Route path="/user/properties/:id" element={<PropertyDetails />} />
    <Route path="/user/reports/lost/:propertyId" element={<ReportProperty type="LOST" />} /><Route path="/user/reports/stolen/:propertyId" element={<ReportProperty type="STOLEN" />} /><Route path="/user/reports" element={<MyReports />} /><Route path="/user/notifications" element={<Notifications />} /><Route path="/notifications" element={<Notifications />} />
    <Route path="/profile" element={<WorkspacePlaceholder title="Profile" description="Manage your account details." />} /><Route path="/user/profile" element={<Navigate to="/profile" replace />} />
    <Route path="/user/transactions" element={<Transactions />} />
    <Route path="/shopkeeper/verify" element={<CheckDevicePage />} /><Route path="/shopkeeper/transactions" element={<ShopkeeperPurchases />} /><Route path="/shopkeeper/encounters" element={<ShopkeeperEncounters />} /><Route path="/shopkeeper/notifications" element={<ShopkeeperNotifications />} /><Route path="/shopkeeper/profile" element={<ShopkeeperProfile />} />
    <Route path="/police/search" element={<CheckDevicePage />} /><Route path="/police/reports" element={<PoliceReports />} /><Route path="/police/recovered" element={<PoliceRecovered />} /><Route path="/police/notifications" element={<PoliceNotifications />} /><Route path="/police/profile" element={<PoliceProfile />} />
    <Route path="/user/reports/lost" element={<Navigate to="/user/properties" replace />} /><Route path="/user/reports/stolen" element={<Navigate to="/user/properties" replace />} />
    <Route path="*" element={<NotFoundPage />} />
  </Routes>;
}
