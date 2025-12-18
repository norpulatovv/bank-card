import { useState } from 'react';

function Login({ onLoginSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    setTimeout(() => {
      console.log('Login:', { email, password });
      setIsLoading(false);
      
      if (onLoginSuccess) {
        onLoginSuccess();
      }
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-sky-100 via-cyan-50 to-blue-100 flex flex-col relative overflow-hidden">
      
      <div className="px-6 pt-3 pb-2 flex justify-between items-center relative z-20">
        <span className="text-[17px] font-semibold text-gray-900">9:41</span>
        <div className="flex items-center gap-1.5">
          <svg width="18" height="12" viewBox="0 0 18 12" fill="none">
            <rect x="0" y="8" width="1.5" height="4" rx="0.5" fill="#000" opacity="1"/>
            <rect x="3" y="6" width="1.5" height="6" rx="0.5" fill="#000" opacity="1"/>
            <rect x="6" y="4" width="1.5" height="8" rx="0.5" fill="#000" opacity="1"/>
            <rect x="9" y="2" width="1.5" height="10" rx="0.5" fill="#000" opacity="1"/>
            <rect x="12" y="0" width="1.5" height="12" rx="0.5" fill="#000" opacity="0.4"/>
          </svg>
          <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
            <path d="M8 3.5C10.2091 3.5 12.2091 4.29086 13.6569 5.58579L15.0711 4.17157C13.1658 2.26633 10.6091 1 8 1C5.39086 1 2.83418 2.26633 0.928932 4.17157L2.34315 5.58579C3.79086 4.29086 5.79086 3.5 8 3.5Z" fill="#000"/>
            <path d="M8 7C9.10457 7 10.1046 7.44772 10.8284 8.17157L12.2426 6.75736C11.0711 5.58579 9.59543 5 8 5C6.40457 5 4.92893 5.58579 3.75736 6.75736L5.17157 8.17157C5.89543 7.44772 6.89543 7 8 7Z" fill="#000"/>
            <circle cx="8" cy="10" r="1.5" fill="#000"/>
          </svg>
          <div className="flex items-center gap-0.5">
            <div className="w-5 h-2.75 border-[1.5px] border-black rounded-[3px] relative">
              <div className="absolute inset-[1.5px] bg-black rounded-[1.5px]"></div>
            </div>
            <div className="w-[1.5px] h-1.25 bg-black rounded-r-[1px]"></div>
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col relative z-10 px-6">
        
        <div className="text-center mt-8 mb-14">
          <h1 className="text-[56px] font-extralight tracking-[0.02em] text-cyan-400 leading-none">
            welcome
          </h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 mb-6">
          
          <input 
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email ID"
            required
            className="w-full h-14 px-5 rounded-[18px] bg-white/95 text-gray-700 
              placeholder:text-gray-400 text-[15px]
              focus:outline-none shadow-sm"
            style={{ border: 'none' }}
          />

          <input 
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            required
            className="w-full h-14 px-5 rounded-[18px] bg-white/95 text-gray-700 
              placeholder:text-gray-400 text-[15px]
              focus:outline-none shadow-sm"
            style={{ border: 'none' }}
          />

          <div className="pt-2">
            <button 
              type="submit"
              disabled={isLoading}
              className="w-full h-14 bg-[#2563EB] text-white rounded-[18px] 
                font-medium text-[17px] shadow-lg
                active:scale-[0.98] disabled:opacity-70 transition-all"
              style={{ border: 'none' }}
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
                  </svg>
                  Yuklanmoqda...
                </span>
              ) : (
                'Password'
              )}
            </button>
          </div>

        </form>

        <div className="text-center mb-6">
          <a href="#" className="text-blue-500 text-sm hover:underline">
            Parolni unutdingizmi?
          </a>
        </div>

        <div className="flex-1"></div>

      </div>

      <div className="absolute bottom-0 left-0 right-0 h-[50%] pointer-events-none z-0">
        <svg className="w-full h-full" viewBox="0 0 430 500" preserveAspectRatio="xMidYMax slice">
          <defs>
            <linearGradient id="m1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#7DD4D4"/>
              <stop offset="100%" stopColor="#5BC2C2"/>
            </linearGradient>
            <linearGradient id="m2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E8BBE0"/>
              <stop offset="100%" stopColor="#D5A8D0"/>
            </linearGradient>
            <linearGradient id="m3" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#5EBDBD"/>
              <stop offset="100%" stopColor="#4FB0B0"/>
            </linearGradient>
          </defs>
          
          <polygon points="0,500 0,240 70,200 150,220 230,190 310,210 390,230 430,240 430,500" fill="url(#m1)"/>
          <polygon points="0,500 30,290 110,270 200,300 290,270 370,285 430,295 430,500" fill="url(#m2)"/>
          <polygon points="0,500 50,320 130,300 210,340 280,310 350,330 410,320 430,330 430,500" fill="url(#m3)"/>
          
          <g opacity="0.7">
            <polygon points="28,450 33,430 23,430" fill="#2D5547"/>
            <polygon points="28,440 35,420 21,420" fill="#3D6557"/>
            <rect x="26" y="450" width="4" height="50" fill="#3D4428"/>
            
            <polygon points="58,460 63,440 53,440" fill="#2D5547"/>
            <rect x="56" y="460" width="4" height="40" fill="#3D4428"/>
            
            <polygon points="370,455 375,435 365,435" fill="#2D5547"/>
            <rect x="368" y="455" width="4" height="45" fill="#3D4428"/>
            
            <polygon points="400,465 405,445 395,445" fill="#2D5547"/>
            <rect x="398" y="465" width="4" height="35" fill="#3D4428"/>
          </g>
        </svg>
      </div>

    </div>
  );
}

export default Login;