import { GOVERNMENT_CONFIG } from '../../utils/constants';

const Header = () => {
  return (
    <div className={`bg-gradient-to-r ${GOVERNMENT_CONFIG.colors.primary} text-white py-6 shadow-lg`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
            <span className="text-pink-600 font-bold text-xl">MX</span>
          </div>
          <div>
            <h1 className="text-2xl font-bold">{GOVERNMENT_CONFIG.name}</h1>
            <p className="text-pink-100">{GOVERNMENT_CONFIG.system}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;