import React from 'react';

const MyInfoCard: React.FC = () => {
  const myInfo = {
    name: "Benjie Jhon Cabajar",
    age: 20,
    location: "Agusan, Cagayan de Oro City",
    school: "University of Science and Technology of the Philippines"
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-sm p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
        <h2 className="mb-4 text-2xl font-bold text-gray-800 border-b pb-2">Student Card</h2>
        <div className="space-y-3 text-gray-600">
          <p><span className="font-semibold text-gray-900">Name:</span> {myInfo.name}</p>
          <p><span className="font-semibold text-gray-900">Age:</span> {myInfo.age}</p>
          <p><span className="font-semibold text-gray-900">Location:</span> {myInfo.location}</p>
          <p><span className="font-semibold text-gray-900">School:</span> {myInfo.school}</p>
        </div>
      </div>
    </div>
  );
};

export default MyInfoCard;