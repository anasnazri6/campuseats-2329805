
import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router'

import { AuthProvider } from './context/AuthProvider.jsx'
import { CartProvider } from './context/CartProvider.jsx'
import Layout from './components/Layout.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import RoleRoute from './components/RoleRoute.jsx'

import HomePage from './pages/HomePage.jsx'
import VendorPage from './pages/VendorPage.jsx'
import CartPage from './pages/CartPage.jsx'
import OrdersPage from './pages/OrdersPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import BecomeVendorPage from './pages/BecomeVendorPage.jsx'

// Load these pages only when needed
const SeedPage = lazy(() => import('./pages/SeedPage.jsx'))
const AdminPage = lazy(() => import('./pages/AdminPage.jsx'))
const DashboardPage = lazy(() => import('./pages/DashboardPage.jsx'))

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <Suspense fallback={<p>Loading page...</p>}>
            <Routes>
              <Route element={<Layout />}>
                <Route index element={<HomePage />} />
                <Route path="vendor/:id" element={<VendorPage />} />
                <Route path="login" element={<LoginPage />} />
                <Route path="register" element={<RegisterPage />} />

                {/* Admin-only seed page */}
                {import.meta.env.DEV && (
                  <Route element={<RoleRoute roles={['admin']} />}>
                    <Route path="seed" element={<SeedPage />} />
                  </Route>
                )}

                {/* Signed-in users */}
                <Route element={<ProtectedRoute />}>
                  <Route path="cart" element={<CartPage />} />
                  <Route path="orders" element={<OrdersPage />} />
                  <Route
                    path="become-vendor"
                    element={<BecomeVendorPage />}
                  />
                </Route>

                {/* Admin-only page */}
                <Route element={<RoleRoute roles={['admin']} />}>
                  <Route path="admin" element={<AdminPage />} />
                </Route>

                {/* Vendor-only dashboard */}
                <Route element={<RoleRoute roles={['vendor']} />}>
                  <Route path="dashboard" element={<DashboardPage />} />
                </Route>

                <Route path="*" element={<NotFoundPage />} />
              </Route>
            </Routes>
          </Suspense>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
