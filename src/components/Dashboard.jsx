import { useState, useEffect } from 'react';

function Dashboard({ onLogout }) {
  const [user, setUser] = useState({
    name: 'John Xavier',
    email: 'john.xavier@example.com',
    cardNumber: '**** **** **** 4192',
    fullCardNumber: '4532 1488 0343 4192',
    cardHolder: 'JOHN XAVIER',
    expiryDate: '12/25',
    cvv: '***',
    availableCredit: 112.50,
    totalCredit: 400.00,
    cardStatus: 'inactive',
    memberSince: '2022'
  });

  const [transactions, setTransactions] = useState([
    { id: 1, date: '24 OCT', fullDate: '2024-10-24', title: 'Apple autopay purchase', category: 'Subscription', amount: -42.56, status: 'Processing', icon: '🍎' },
    { id: 2, date: '20 SEP', fullDate: '2024-09-20', title: 'Razorpay Software', category: 'Software', amount: -42.56, status: 'Completed', icon: '💼' },
    { id: 3, date: '28 SEP', fullDate: '2024-09-28', title: 'Cashback Reward', category: 'Cashback', amount: 50.43, status: 'Completed', icon: '🎁' },
    { id: 4, date: '01 AUG', fullDate: '2024-08-01', title: 'Razorpay Software', category: 'Software', amount: -42.56, status: 'Completed', icon: '💼' },
  ]);

  const [activeTab, setActiveTab] = useState('home');
  const [showCardDetails, setShowCardDetails] = useState(false);
  const [notifications, setNotifications] = useState(3);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [showNotificationPanel, setShowNotificationPanel] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [cardLocked, setCardLocked] = useState(false);

  const notificationsList = [
    { id: 1, title: 'Payment Received', message: 'You received $50.43 cashback', time: '2h ago', type: 'success' },
    { id: 2, title: 'Card Delivery', message: 'Your card will arrive tomorrow', time: '5h ago', type: 'info' },
    { id: 3, title: 'Security Alert', message: 'New login from Chrome', time: '1d ago', type: 'warning' },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleNotificationClick = () => {
    setShowNotificationPanel(!showNotificationPanel);
  };

  const handleProfileClick = () => {
    setShowProfileMenu(!showProfileMenu);
  };

  const handleActivateCard = () => {
    if (user.cardStatus === 'active') {
      alert('✅ Kartangiz allaqachon faollashtirilgan!');
      return;
    }
    if (confirm('📬 Jismoniy kartani faollashtirmoqchimisiz?')) {
      const activationCode = prompt('6 raqamli aktivatsiya kodini kiriting:');
      if (activationCode && activationCode.length === 6) {
        setUser({ ...user, cardStatus: 'active' });
        alert('✅ Karta muvaffaqiyatli faollashtirildi!\n\n🎉 Tabriklaymiz! Endi kartadan foydalanishingiz mumkin.');
        const newTransaction = {
          id: transactions.length + 1,
          date: new Date().toLocaleDateString('en-US', { day: '2-digit', month: 'short' }).toUpperCase(),
          fullDate: new Date().toISOString().split('T')[0],
          title: 'Card Activation Fee',
          category: 'Service',
          amount: -5.00,
          status: 'Completed',
          icon: '✅'
        };
        setTransactions([newTransaction, ...transactions]);
      } else {
        alert('❌ Noto\'g\'ri kod!');
      }
    }
  };

  const handleCardDetails = () => {
    setShowCardDetails(!showCardDetails);
    if (!showCardDetails) {
      alert(`💳 KARTA MA'LUMOTLARI\n\n━━━━━━━━━━━━━━━━━━━━\nKarta raqami: ${user.fullCardNumber}\nEgasi: ${user.cardHolder}\nAmal qilish: ${user.expiryDate}\nCVV: ${user.cvv}\nHolat: ${user.cardStatus === 'active' ? '🟢 Faol' : '🔴 Faol emas'}\nA'zo: ${user.memberSince} yildan\n━━━━━━━━━━━━━━━━━━━━\n\n⚠️ Bu ma'lumotlarni hech kim bilan baham ko'rmang!`);
    }
  };

  const handleCardOptions = () => {
    const options = ['━━━━━ KARTA SOZLAMALARI ━━━━━', '', '1. 🔒 Kartani bloklash/ochish', '2. 🔢 PIN kodni o\'zgartirish', '3. 💰 Limit sozlamalari', '4. 📊 Karta statistikasi', '5. 🌍 Chet el to\'lovlari', '6. 📱 Contactless sozlash', '7. 🎨 Karta dizaynini o\'zgartirish', '8. ❌ Bekor qilish', '', '━━━━━━━━━━━━━━━━━━━━━━━━'];
    const choice = prompt(options.join('\n') + '\n\nTanlang (1-8):');

    switch (choice) {
      case '1': handleLockCard(); break;
      case '2': handleChangePIN(); break;
      case '3': handleSetLimit(); break;
      case '4': handleCardStats(); break;
      case '5': handleInternationalPayments(); break;
      case '6': handleContactless(); break;
      case '7': handleCardDesign(); break;
      default: alert('❌ Bekor qilindi');
    }
  };

  const handleLockCard = () => {
    if (cardLocked) {
      if (confirm('🔓 Kartani ochmoqchimisiz?')) {
        setCardLocked(false);
        alert('✅ Karta ochildi! Endi foydalanishingiz mumkin.');
      }
    } else {
      if (confirm('🔒 Kartani bloklashni xohlaysizmi?\n\nBu vaqtinchalik bloklash. Istalgan vaqt ochishingiz mumkin.')) {
        setCardLocked(true);
        alert('✅ Karta vaqtinchalik bloklandi!\n\n🔒 Xavfsizligingiz ta\'minlandi.');
      }
    }
  };

  const handleChangePIN = () => {
    const oldPin = prompt('❗ Hozirgi PIN kodingizni kiriting:');
    if (!oldPin || oldPin.length !== 4) {
      alert('❌ Noto\'g\'ri PIN!');
      return;
    }
    const newPin = prompt('🔐 Yangi 4 raqamli PIN kodni kiriting:');
    if (!newPin || newPin.length !== 4) {
      alert('❌ PIN kod 4 ta raqamdan iborat bo\'lishi kerak!');
      return;
    }
    const confirmPin = prompt('🔐 Yangi PIN kodni tasdiqlang:');
    if (newPin !== confirmPin) {
      alert('❌ PIN kodlar mos kelmadi!');
      return;
    }
    alert('✅ PIN kod muvaffaqiyatli o\'zgartirildi!\n\n🔐 Yangi PIN kodingizni eslab qoling.');
  };

  const handleSetLimit = () => {
    const limitType = prompt('💰 LIMIT TURLARI:\n\n1. Kunlik limit\n2. Haftalik limit\n3. Oylik limit\n4. Bir martalik to\'lov limiti\n\nTanlang (1-4):');
    if (!limitType || !['1', '2', '3', '4'].includes(limitType)) return;
    const limit = prompt('💵 Limit miqdorini kiriting ($):');
    if (limit && !isNaN(limit)) {
      const limitNames = { '1': 'Kunlik', '2': 'Haftalik', '3': 'Oylik', '4': 'Bir martalik' };
      alert(`✅ ${limitNames[limitType]} limit $${limit} ga o'rnatildi!`);
    }
  };

  const handleCardStats = () => {
    const totalSpent = transactions.filter(t => t.amount < 0).reduce((sum, t) => sum + Math.abs(t.amount), 0);
    const totalEarned = transactions.filter(t => t.amount > 0).reduce((sum, t) => sum + t.amount, 0);
    alert(`📊 KARTA STATISTIKASI\n\n━━━━━━━━━━━━━━━━━━━━\nBu oy xarajatlar: $${totalSpent.toFixed(2)}\nBu oy kirimlar: $${totalEarned.toFixed(2)}\nTranzaksiyalar: ${transactions.length} ta\nO'rtacha xarajat: $${(totalSpent / transactions.filter(t => t.amount < 0).length).toFixed(2)}\n━━━━━━━━━━━━━━━━━━━━\n\n📈 Eng ko'p: ${transactions.reduce((max, t) => Math.abs(t.amount) > Math.abs(max.amount) ? t : max).category}`);
  };

  const handleInternationalPayments = () => {
    const enabled = confirm('🌍 Chet el to\'lovlarini yoqmoqchimisiz?\n\n⚠️ Qo\'shimcha komissiya olinishi mumkin.');
    if (enabled) {
      alert('✅ Chet el to\'lovlari yoqildi!\n\n🌎 Endi butun dunyoda foydalanishingiz mumkin.');
    }
  };

  const handleContactless = () => {
    const enabled = confirm('📱 Contactless to\'lovlarni yoqmoqchimisiz?\n\nTelefon yaqinlashtirish orqali to\'lov.');
    if (enabled) {
      alert('✅ Contactless yoqildi!\n\n📱 NFC orqali to\'lov qilishingiz mumkin.');
    }
  };

  const handleCardDesign = () => {
    const designs = ['1. 🌊 Ocean Blue', '2. 🌅 Sunset Orange', '3. 🌲 Forest Green', '4. 🌸 Cherry Blossom', '5. 🌌 Midnight Black', '6. ⚪ Classic White'];
    const choice = prompt(designs.join('\n') + '\n\nDizaynni tanlang (1-6):');
    if (choice && ['1', '2', '3', '4', '5', '6'].includes(choice)) {
      alert('✅ Karta dizayni o\'zgartirildi!\n\n🎨 Yangi dizayn 3-5 ish kunida yetkaziladi.');
    }
  };

  const handleAllStatements = () => {
    alert('📄 BARCHA HISOBOTLAR\n\n━━━━━━━━━━━━━━━━━━━━\n📅 2024 Dekabr (Joriy)\n📅 2024 Noyabr - $287.50\n📅 2024 Oktyabr - $345.20\n📅 2024 Sentyabr - $412.80\n📅 2024 Avgust - $298.45\n📅 2024 Iyul - $356.90\n━━━━━━━━━━━━━━━━━━━━\n\n💾 Yuklab olish uchun oyni tanlang...');
  };

  const handleDownloadStatement = () => {
    const confirmed = confirm('⬇️ SO\'NGGI HISOBOTNI YUKLASH\n\nFayl: statement_dec_2024.pdf\nHajm: 245 KB\nSana: 12 Avgust 2022\n\nYuklab olmoqchimisiz?');
    if (confirmed) {
      alert('📥 Yuklanmoqda...');
      setTimeout(() => {
        alert('✅ YUKLASH TUGALLANDI!\n\n📁 Fayl joylashuvi: Downloads/\n📄 statement_dec_2024.pdf\n\n🔐 Fayl parol bilan himoyalangan.\nParol: sizning tug\'ilgan kuningiz (DDMMYY)');
      }, 2000);
    }
  };

  const handleViewAllTransactions = () => {
    const allTransactions = transactions.map((t, index) => `${index + 1}. ${t.icon} ${t.date}\n   ${t.title}\n   ${t.amount > 0 ? '+' : ''}$${Math.abs(t.amount).toFixed(2)} • ${t.status}\n   📁 ${t.category}`).join('\n\n');
    alert(`📊 BARCHA TRANZAKSIYALAR\n\n━━━━━━━━━━━━━━━━━━━━\n${allTransactions}\n━━━━━━━━━━━━━━━━━━━━\n\nJami: ${transactions.length} ta tranzaksiya`);
  };

  const handleTransactionClick = (transaction) => {
    const actions = confirm(`📝 TRANZAKSIYA TAFSILOTLARI\n\n━━━━━━━━━━━━━━━━━━━━\n${transaction.icon} ${transaction.title}\n\n💰 Miqdor: ${transaction.amount > 0 ? '+' : ''}$${Math.abs(transaction.amount).toFixed(2)}\n📅 Sana: ${transaction.date} (${transaction.fullDate})\n📁 Kategoriya: ${transaction.category}\n✓ Holat: ${transaction.status}\n🆔 ID: #TRX${transaction.id}00${Math.floor(Math.random() * 1000)}\n━━━━━━━━━━━━━━━━━━━━\n\nMurojaat qilmoqchimisiz?`);
    if (actions) {
      const reason = prompt('⚠️ MUROJAAT SABABI:\n\n1. Tan olmadim\n2. Noto\'g\'ri miqdor\n3. Dublikat to\'lov\n4. Boshqa\n\nTanlang (1-4):');
      if (reason && ['1', '2', '3', '4'].includes(reason)) {
        const details = prompt('📝 Qo\'shimcha izoh yozing:');
        if (details) {
          alert(`✅ MUROJAAT YUBORILDI!\n\n📋 Ariza raqami: #DIS${Date.now()}\n⏱️ Ko'rib chiqish: 3-5 ish kuni\n\n📧 Natijani emailga yuboramiz.`);
        }
      }
    }
  };

  const handleShareFeedback = () => {
    const rating = prompt('⭐ Xizmatimizni baholang:\n\n1 - Juda yomon\n2 - Yomon\n3 - O\'rtacha\n4 - Yaxshi\n5 - A\'lo\n\nBahoyingiz (1-5):');
    if (rating && ['1', '2', '3', '4', '5'].includes(rating)) {
      const feedback = prompt('💬 Fikr-mulohazangiz:\n\n(Nimani yaxshilashimiz kerak?)');
      if (feedback && feedback.trim()) {
        alert(`✅ RAHMAT!\n\n⭐ Baho: ${rating}/5\n💬 Sizning fikringiz:\n"${feedback}"\n\n🎁 Bonus: +10 ball hisobingizga qo'shildi!`);
        const bonusTransaction = {
          id: transactions.length + 1,
          date: new Date().toLocaleDateString('en-US', { day: '2-digit', month: 'short' }).toUpperCase(),
          fullDate: new Date().toISOString().split('T')[0],
          title: 'Feedback Bonus',
          category: 'Reward',
          amount: 10.00,
          status: 'Completed',
          icon: '🎁'
        };
        setTransactions([bonusTransaction, ...transactions]);
        setUser({ ...user, availableCredit: user.availableCredit + 10 });
      }
    }
  };

  const handleTabClick = (tabName) => {
    setActiveTab(tabName);
    const messages = {
      home: null,
      analytics: `📊 ANALITIKA\n\n━━━━━━━━━━━━━━━━━━━━\nBu oy:\n• Xarajatlar: $${transactions.filter(t => t.amount < 0).reduce((s, t) => s + Math.abs(t.amount), 0).toFixed(2)}\n• Kirimlar: $${transactions.filter(t => t.amount > 0).reduce((s, t) => s + t.amount, 0).toFixed(2)}\n\nTOP kategoriyalar:\n1. Software - 35%\n2. Subscription - 25%\n3. Cashback - 20%\n━━━━━━━━━━━━━━━━━━━━`,
      payments: `💰 TO'LOVLAR\n\n━━━━━━━━━━━━━━━━━━━━\n• 💸 Pul o'tkazish\n• 📱 Telefon to'ldirish\n• 💡 Kommunal to'lovlar\n• 🎓 Ta'lim to'lovlari\n• 🏥 Tibbiy to'lovlar\n• 🚗 Transport\n━━━━━━━━━━━━━━━━━━━━`,
      more: `⚙️ SOZLAMALAR\n\n━━━━━━━━━━━━━━━━━━━━\n👤 Profil\n🔒 Xavfsizlik\n🔔 Bildirishnomalar\n💳 Karta sozlamalari\n🌐 Til / Language\n❓ Yordam\n📞 Qo'llab-quvvatlash\n🚪 Chiqish\n━━━━━━━━━━━━━━━━━━━━`
    };
    if (messages[tabName]) {
      alert(messages[tabName]);
    }
  };

  const handleQuickAction = (action) => {
    const actions = {
      transfer: '💸 Pul o\'tkazish oynasi ochilmoqda...',
      topup: '📱 Telefon to\'ldirish',
      pay: '💰 To\'lov amalga oshirish',
      request: '📩 Pul so\'rash'
    };
    alert(actions[action]);
  };

  const handleLogoutClick = () => {
    if (confirm('🚪 Hisobdan chiqmoqchimisiz?')) {
      alert('👋 Xayr! Tez orada ko\'rishguncha!');
      if (onLogout) {
        onLogout();
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-blue-50 to-purple-50 relative overflow-x-hidden">

      <div className="px-6 pt-3 pb-2 flex justify-between items-center bg-gradient-to-r from-white/50 to-transparent backdrop-blur-sm">
        <span className="text-[17px] font-semibold text-gray-900">
          {currentTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false })}
        </span>
        <div className="flex items-center gap-[6px]">
          <svg width="18" height="12" viewBox="0 0 18 12" fill="none">
            <rect x="0" y="8" width="1.5" height="4" rx="0.5" fill="#000" />
            <rect x="3" y="6" width="1.5" height="6" rx="0.5" fill="#000" />
            <rect x="6" y="4" width="1.5" height="8" rx="0.5" fill="#000" />
            <rect x="9" y="2" width="1.5" height="10" rx="0.5" fill="#000" />
            <rect x="12" y="0" width="1.5" height="12" rx="0.5" fill="#000" opacity="1" />
          </svg>
          <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
            <path d="M8 3.5C10.2091 3.5 12.2091 4.29086 13.6569 5.58579L15.0711 4.17157C13.1658 2.26633 10.6091 1 8 1C5.39086 1 2.83418 2.26633 0.928932 4.17157L2.34315 5.58579C3.79086 4.29086 5.79086 3.5 8 3.5Z" fill="#000" />
            <path d="M8 7C9.10457 7 10.1046 7.44772 10.8284 8.17157L12.2426 6.75736C11.0711 5.58579 9.59543 5 8 5C6.40457 5 4.92893 5.58579 3.75736 6.75736L5.17157 8.17157C5.89543 7.44772 6.89543 7 8 7Z" fill="#000" />
            <circle cx="8" cy="10" r="1.5" fill="#000" />
          </svg>
          <div className="flex items-center gap-[2px]">
            <div className="w-[22px] h-[11px] border-[1.5px] border-black rounded-[3px] relative">
              <div className="absolute inset-[1.5px] bg-black rounded-[1.5px]"></div>
            </div>
            <div className="w-[1.5px] h-[5px] bg-black rounded-r-[1px]"></div>
          </div>
        </div>
      </div>

      <div className="px-6 pb-28">

        <div className="mt-4 mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-light text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-blue-600">
              hi there,
            </h2>
            <p className="text-sm text-gray-600 mt-1">Welcome back, {user.name.split(' ')[0]}! 👋</p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleNotificationClick}
              className="relative w-11 h-11 rounded-full bg-gradient-to-br from-white to-blue-50 flex items-center justify-center shadow-lg hover:shadow-xl transition-all active:scale-95 border border-blue-100"
            >
              <svg className="w-5 h-5 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              {notifications > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-red-500 to-pink-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-lg animate-pulse">
                  {notifications}
                </span>
              )}
            </button>

            <button
              onClick={handleProfileClick}
              className="w-11 h-11 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center shadow-lg hover:shadow-xl transition-all active:scale-95 text-white font-bold text-lg border-2 border-white"
            >
              {user.name.charAt(0)}
            </button>
          </div>
        </div>

        {showNotificationPanel && (
          <div className="mb-6 bg-white rounded-3xl p-5 shadow-xl border border-blue-100">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800">🔔 Bildirishnomalar</h3>
              <button
                onClick={() => setNotifications(0)}
                className="text-xs text-blue-500 hover:underline"
              >
                O'qilgan
              </button>
            </div>
            <div className="space-y-3">
              {notificationsList.map(notif => (
                <div key={notif.id} className="flex gap-3 p-3 rounded-xl hover:bg-blue-50 transition-all cursor-pointer">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${notif.type === 'success' ? 'bg-green-100' :
                      notif.type === 'warning' ? 'bg-yellow-100' : 'bg-blue-100'
                    }`}>
                    {notif.type === 'success' ? '✅' : notif.type === 'warning' ? '⚠️' : 'ℹ️'}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-gray-800">{notif.title}</p>
                    <p className="text-xs text-gray-600">{notif.message}</p>
                    <p className="text-xs text-gray-400 mt-1">{notif.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {showProfileMenu && (
          <div className="mb-6 bg-white rounded-3xl p-5 shadow-xl border border-blue-100">
            <div className="flex items-center gap-4 mb-4 pb-4 border-b border-gray-100">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-white font-bold text-2xl">
                {user.name.charAt(0)}
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800">{user.name}</h3>
                <p className="text-sm text-gray-600">{user.email}</p>
                <p className="text-xs text-gray-400 mt-1">Member since {user.memberSince}</p>
              </div>
            </div>
            <div className="space-y-2">
              <button className="w-full text-left px-4 py-3 rounded-xl hover:bg-blue-50 transition-all text-sm font-medium text-gray-700">
                👤 Edit Profile
              </button>
              <button className="w-full text-left px-4 py-3 rounded-xl hover:bg-blue-50 transition-all text-sm font-medium text-gray-700">
                🔒 Privacy & Security
              </button>
              <button className="w-full text-left px-4 py-3 rounded-xl hover:bg-blue-50 transition-all text-sm font-medium text-gray-700">
                ⚙️ Settings
              </button>
              <button
                onClick={handleLogoutClick}
                className="w-full text-left px-4 py-3 rounded-xl hover:bg-red-50 transition-all text-sm font-medium text-red-600"
              >
                🚪 Logout
              </button>
            </div>
          </div>
        )}

        {user.cardStatus !== 'active' && (
          <div
            onClick={handleActivateCard}
            className="mb-6 p-4 bg-gradient-to-r from-orange-50 to-red-50 rounded-2xl border-l-4 border-orange-500 cursor-pointer hover:shadow-lg transition-all"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center flex-shrink-0">
                <span className="text-white text-xl">⚡</span>
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-gray-800">Activate Your Card</p>
                <p className="text-xs text-gray-600">Click here to activate your physical card</p>
              </div>
              <svg className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke
                  Linecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        )}
        <div className="relative mb-6">
          <div className="relative bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 rounded-[32px] p-7 shadow-2xl overflow-hidden">

            <div className="absolute inset-0">
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '1s' }}></div>
            </div>

            {cardLocked && (
              <div className="absolute top-4 right-4 px-3 py-1 bg-red-500 text-white text-xs font-bold rounded-full flex items-center gap-1 z-20 animate-pulse">
                🔒 Locked
              </div>
            )}

            <div className="relative z-10 mb-8 flex items-center justify-between">
              <div className="w-12 h-10 bg-gradient-to-br from-yellow-300 to-yellow-500 rounded-lg shadow-lg">
                <div className="w-full h-full grid grid-cols-3 gap-[2px] p-1">
                  {[...Array(9)].map((_, i) => (
                    <div key={i} className="bg-yellow-600/30 rounded-sm"></div>
                  ))}
                </div>
              </div>
              <div className="flex gap-2">
                <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm"></div>
                <div className="w-8 h-8 rounded-full bg-white/30 backdrop-blur-sm -ml-4"></div>
              </div>
            </div>

            <div className="relative z-10">
              <div className="mb-8">
                <p className="text-2xl font-bold text-white tracking-[0.15em] mb-2">
                  {showCardDetails ? user.fullCardNumber : user.cardNumber}
                </p>
                <p className="text-sm text-white/80 uppercase tracking-wider">
                  {user.cardHolder}
                </p>
              </div>

              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-xs text-white/60 uppercase tracking-wide mb-1">Valid Thru</p>
                  <p className="text-sm font-semibold text-white">{user.expiryDate}</p>
                </div>
                {showCardDetails && (
                  <div>
                    <p className="text-xs text-white/60 uppercase tracking-wide mb-1">CVV</p>
                    <p className="text-sm font-semibold text-white">{user.cvv}</p>
                  </div>
                )}
                <div className="flex gap-2">
                  <button
                    onClick={handleCardDetails}
                    className="px-4 py-2 bg-white/20 backdrop-blur-md rounded-xl text-white text-sm font-medium shadow-lg hover:bg-white/30 transition-all active:scale-95 border border-white/30"
                  >
                    {showCardDetails ? '👁️ Hide' : '👁️ Show'}
                  </button>
                  <button
                    onClick={handleCardOptions}
                    className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center shadow-lg hover:bg-white/30 transition-all active:scale-95 border border-white/30"
                  >
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <circle cx="10" cy="5" r="1.5" />
                      <circle cx="10" cy="10" r="1.5" />
                      <circle cx="10" cy="15" r="1.5" />
                    </svg>
                  </button>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-xs text-white/80 font-medium">Available Credit</span>
                  <div className="text-right">
                    <span className="text-xl font-bold text-white">${user.availableCredit.toFixed(2)}</span>
                    <span className="text-sm text-white/60">/${user.totalCredit.toFixed(2)}</span>
                  </div>
                </div>
                <div className="relative w-full h-3 bg-white/20 rounded-full overflow-hidden">
                  <div
                    className="absolute inset-0 bg-gradient-to-r from-green-400 via-emerald-400 to-teal-400 rounded-full transition-all duration-500 shadow-lg"
                    style={{ width: `${(user.availableCredit / user.totalCredit) * 100}%` }}
                  >
                    <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                  </div>
                </div>
                <p className="text-xs text-white/60 mt-2">
                  {((user.availableCredit / user.totalCredit) * 100).toFixed(0)}% available
                </p>
              </div>
            </div>
          </div>

          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-purple-600/20 rounded-[32px] blur-xl -z-10 translate-y-2"></div>
        </div>

        <div className="grid grid-cols-4 gap-3 mb-6">
          {[
            { action: 'transfer', icon: '💸', label: 'Transfer', colors: 'from-blue-400 to-cyan-500' },
            { action: 'topup', icon: '📱', label: 'Top Up', colors: 'from-purple-400 to-pink-500' },
            { action: 'pay', icon: '💰', label: 'Pay', colors: 'from-orange-400 to-red-500' },
            { action: 'request', icon: '📩', label: 'Request', colors: 'from-green-400 to-emerald-500' }
          ].map(item => (
            <button
              key={item.action}
              onClick={() => handleQuickAction(item.action)}
              className="flex flex-col items-center gap-2 p-4 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all active:scale-95"
            >
              <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${item.colors} flex items-center justify-center shadow-md`}>
                <span className="text-white text-xl">{item.icon}</span>
              </div>
              <span className="text-xs font-medium text-gray-700">{item.label}</span>
            </button>
          ))}
        </div>

        <button
          onClick={handleAllStatements}
          className="w-full flex items-center gap-3 px-5 py-4 bg-white rounded-2xl mb-3 hover:shadow-lg transition-all active:scale-[0.99] shadow-md border border-blue-50"
        >
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-50 to-cyan-50 flex items-center justify-center">
            <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <span className="flex-1 text-left text-blue-600 font-semibold">All statements</span>
          <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        <button
          onClick={handleDownloadStatement}
          className="w-full flex items-center justify-between px-5 py-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl mb-6 shadow-md hover:shadow-lg transition-all active:scale-[0.99] border border-green-100"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center shadow-md">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
              </svg>
            </div>
            <div className="text-left">
              <p className="text-green-700 font-semibold text-sm">Download latest statement</p>
              <p className="text-xs text-gray-500">Generated on 12 Aug 2022</p>
            </div>
          </div>
          <span className="px-3 py-1.5 bg-green-500 text-white text-xs font-bold rounded-full shadow-lg">
            New
          </span>
        </button>

        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-gray-800">Recent Transactions</h3>
            <button
              onClick={handleViewAllTransactions}
              className="text-sm text-blue-500 font-medium hover:underline"
            >
              See All
            </button>
          </div>

          <div className="bg-white rounded-3xl shadow-lg overflow-hidden border border-blue-50">
            {transactions.map((transaction) => (
              <button
                key={transaction.id}
                onClick={() => handleTransactionClick(transaction)}
                className="w-full flex items-center justify-between p-4 border-b border-gray-50 hover:bg-blue-50/50 transition-all active:scale-[0.99] last:border-b-0"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl shadow-md ${transaction.amount > 0
                      ? 'bg-gradient-to-br from-green-400 to-emerald-500'
                      : 'bg-gradient-to-br from-blue-400 to-purple-500'
                    }`}>
                    <span className="filter drop-shadow-lg">{transaction.icon}</span>
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-semibold text-gray-800">{transaction.title}</p>
                    <p className="text-xs text-gray-500">{transaction.date} • {transaction.category}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`text-base font-bold ${transaction.amount > 0 ? 'text-green-600' : 'text-gray-800'}`}>
                    {transaction.amount > 0 ? '+' : ''}${Math.abs(transaction.amount).toFixed(2)}
                  </span>
                  <p className="text-xs text-gray-400">{transaction.status}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4 p-5 bg-gradient-to-r from-purple-50 via-pink-50 to-orange-50 rounded-3xl shadow-lg border border-purple-100">
          <div className="flex-1">
            <h4 className="text-base font-bold text-gray-800 mb-1">💬 Share Your Feedback</h4>
            <p className="text-sm text-gray-600 mb-3">
              Help us improve your banking experience!
            </p>
            <button
              onClick={handleShareFeedback}
              className="px-5 py-2.5 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm font-bold rounded-xl shadow-lg hover:shadow-xl transition-all active:scale-95"
            >
              Give Feedback ⭐
            </button>
          </div>
          <div className="w-20 h-20 rounded-2xl overflow-hidden shadow-lg flex-shrink-0">
            <div className="w-full h-full bg-gradient-to-br from-purple-300 via-pink-300 to-orange-300"></div>
          </div>
        </div>

      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-gray-200 px-6 py-4 flex justify-around items-center shadow-2xl">
        {[
          { tab: 'home', icon: 'M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z', fill: true, color: 'blue' },
          { tab: 'analytics', icon: 'M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z', fill: false, color: 'purple' },
          { tab: 'payments', icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z', fill: false, color: 'green' },
          { tab: 'more', icon: 'M4 6h16M4 12h16M4 18h16', fill: false, color: 'orange' }
        ].map(({ tab, icon, fill, color }) => {
          const isActive = activeTab === tab;
          return (
            <button
              key={tab}
              onClick={() => handleTabClick(tab)}
              className={`flex flex-col items-center gap-1 transition-all active:scale-95 ${isActive ? `text-${color}-600` : 'text-gray-400'
                }`}
            >
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${isActive
                  ? `bg-gradient-to-br from-${color}-500 to-${color}-600 shadow-lg`
                  : 'bg-transparent'
                }`}>
                <svg className={`w-6 h-6 ${isActive ? 'text-white' : 'text-current'}`} fill={fill ? 'currentColor' : 'none'} stroke={fill ? 'none' : 'currentColor'} viewBox="0 0 24 24" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d={icon} />
                </svg>
              </div>
              <span className="text-[10px] font-semibold capitalize">{tab}</span>
            </button>
          );
        })}
      </div>

    </div>
  );
}
export default Dashboard;