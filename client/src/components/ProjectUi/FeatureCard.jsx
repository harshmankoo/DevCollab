function FeatureCard({ icon, title, description }) {
  return (
    <div className="w-full max-w-sm bg-gray-900 border border-white/10 rounded-2xl p-6 text-white relative overflow-hidden hover:bg-gray-700">
      
      {/* icon box */}
      <div className="w-11 h-11 rounded-xl bg-[#20283a] border border-white/10 flex items-center justify-center mb-6">
        {icon}
      </div>

      {/* text */}
      <h3 className="text-lg font-bold mb-3">
        {title}
      </h3>

      <p className="text-sm text-gray-400 leading-6">
        {description}
      </p>
    </div>
  );
}

export default FeatureCard;