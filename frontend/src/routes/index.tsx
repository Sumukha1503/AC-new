import { LoginPage } from '@/pages/auth/LoginPage'
import { RegisterPage } from '@/pages/auth/RegisterPage'
import { DashboardPage } from '@/pages/dashboard/DashboardPage'
import { AlumniDirectoryPage } from '@/pages/directory/AlumniDirectoryPage'
import { FeedPage } from '@/pages/feed/FeedPage'
import { MessagesPage } from '@/pages/messages/MessagesPage'
import { ConnectionsPage } from '@/pages/connections/ConnectionsPage'
import { JobsPage } from '@/pages/jobs/JobsPage'
import { ProtectedRoute } from './ProtectedRoute'

export const routes = [
    {
        path: '/login',
        element: <LoginPage />,
    },
    {
        path: '/register',
        element: <RegisterPage />,
    },
    {
        path: '/',
        element: <ProtectedRoute><DashboardPage /></ProtectedRoute>,
    },
    {
        path: '/directory',
        element: <ProtectedRoute><AlumniDirectoryPage /></ProtectedRoute>,
    },
    {
        path: '/feed',
        element: <ProtectedRoute><FeedPage /></ProtectedRoute>,
    },
    {
        path: '/messages',
        element: <ProtectedRoute><MessagesPage /></ProtectedRoute>,
    },
    {
        path: '/connections',
        element: <ProtectedRoute><ConnectionsPage /></ProtectedRoute>,
    },
    {
        path: '/jobs',
        element: <ProtectedRoute><JobsPage /></ProtectedRoute>,
    },
]
