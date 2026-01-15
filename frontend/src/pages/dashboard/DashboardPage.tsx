export const DashboardPage = () => {
    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-lg shadow">
                    <h3 className="font-semibold mb-2">Connections</h3>
                    <p className="text-2xl font-bold">0</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow">
                    <h3 className="font-semibold mb-2">Posts</h3>
                    <p className="text-2xl font-bold">0</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow">
                    <h3 className="font-semibold mb-2">Events</h3>
                    <p className="text-2xl font-bold">0</p>
                </div>
            </div>
        </div>
    )
}
