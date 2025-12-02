import React from 'react';

const MoodSelector: React.FC = () => {
  
  const moods = [
    { key: 'happy', icon: 'fas fa-smile', label: 'Happy', bgClass: 'bg-gradient-to-br from-pink-200 to-pink-300' },
    { key: 'energetic', icon: 'fas fa-bolt', label: 'Energetic', bgClass: 'bg-gradient-to-br from-blue-200 to-blue-300' },
    { key: 'chill', icon: 'fas fa-couch', label: 'Chill', bgClass: 'bg-gradient-to-br from-green-200 to-green-300' },
    { key: 'melancholy', icon: 'fas fa-cloud', label: 'Melancholy', bgClass: 'bg-gradient-to-br from-purple-200 to-purple-300' },
    { key: 'focused', icon: 'fas fa-brain', label: 'Focused', bgClass: 'bg-gradient-to-br from-yellow-200 to-yellow-300' },
  ];

  return (
    <div className="flex flex-wrap gap-5 justify-center mb-10">
      
      {moods.map((mood) => (
        <div
          key={mood.key} 
          className={`bg-white/10 border-none rounded-xl p-5 text-white text-xl flex flex-col items-center gap-2.5 cursor-pointer transition-all duration-300 w-40 backdrop-blur-md hover:-translate-y-1 hover:shadow-lg ${mood.bgClass}`}
        >
          <div className="text-4xl">
            <i className={mood.icon}></i> 
          </div>
          <div>{mood.label}</div> 
        </div>
      ))}
    </div>
  );
};

export default MoodSelector;