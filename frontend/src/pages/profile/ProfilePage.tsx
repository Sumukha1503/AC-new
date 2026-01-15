import React from 'react';
import { useAuth } from '@/hooks';
import { Avatar } from '@/components/ui';

const ProfilePage: React.FC = () => {
    const { user } = useAuth();

    return (
        <div className="max-w-4xl mx-auto">
            <div className="bg-white shadow-sm rounded-lg">
                <div className="px-6 py-8">
                    <div className="flex items-center space-x-6">
                        <Avatar
                            src={user?.profile_picture}
                            fallback={user?.first_name?.charAt(0) || 'U'}
                            size="xl"
                        />
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">
                                {user?.first_name} {user?.last_name}
                            </h1>
                            <p className="text-lg text-gray-600">
                                {user?.current_role} {user?.current_company && `at ${user.current_company}`}
                            </p>
                            <p className="text-sm text-gray-500 capitalize">
                                {user?.role?.toLowerCase().replace('_', ' ')} • {user?.college?.name}
                            </p>
                        </div>
                    </div>

                    <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                            <h2 className="text-lg font-medium text-gray-900 mb-4">Profile Information</h2>
                            <dl className="space-y-3">
                                <div>
                                    <dt className="text-sm font-medium text-gray-500">Email</dt>
                                    <dd className="text-sm text-gray-900">{user?.email}</dd>
                                </div>
                                <div>
                                    <dt className="text-sm font-medium text-gray-500">Branch</dt>
                                    <dd className="text-sm text-gray-900">{user?.branch}</dd>
                                </div>
                                <div>
                                    <dt className="text-sm font-medium text-gray-500">Graduation Year</dt>
                                    <dd className="text-sm text-gray-900">{user?.graduation_year}</dd>
                                </div>
                                {user?.location && (
                                    <div>
                                        <dt className="text-sm font-medium text-gray-500">Location</dt>
                                        <dd className="text-sm text-gray-900">{user.location}</dd>
                                    </div>
                                )}
                            </dl>
                        </div>

                        <div>
                            <h2 className="text-lg font-medium text-gray-900 mb-4">Skills & Interests</h2>
                            {user?.skills && user.skills.length > 0 && (
                                <div className="mb-4">
                                    <h3 className="text-sm font-medium text-gray-500 mb-2">Skills</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {user.skills.map((skill, index) => (
                                            <span
                                                key={index}
                                                className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800"
                                            >
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}
                            {user?.interests && user.interests.length > 0 && (
                                <div>
                                    <h3 className="text-sm font-medium text-gray-500 mb-2">Interests</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {user.interests.map((interest, index) => (
                                            <span
                                                key={index}
                                                className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800"
                                            >
                                                {interest}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {user?.bio && (
                        <div className="mt-8">
                            <h2 className="text-lg font-medium text-gray-900 mb-4">About</h2>
                            <p className="text-gray-700">{user.bio}</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;