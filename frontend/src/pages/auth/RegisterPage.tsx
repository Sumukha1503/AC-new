export const RegisterPage = () => {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <div className="max-w-md w-full space-y-8 p-8 bg-white rounded-lg shadow">
                <h2 className="text-3xl font-bold text-center">Register</h2>
                <form className="mt-8 space-y-4">
                    <input type="text" placeholder="Username" className="w-full px-3 py-2 border rounded-md" />
                    <input type="email" placeholder="Email" className="w-full px-3 py-2 border rounded-md" />
                    <input type="password" placeholder="Password" className="w-full px-3 py-2 border rounded-md" />
                    <button type="submit" className="w-full py-2 px-4 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                        Register
                    </button>
                </form>
            </div>
        </div>
    )
}
