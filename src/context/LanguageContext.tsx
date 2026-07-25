import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language } from '../types';

interface Translations {
  [key: string]: string;
}

const translations: Record<Language, Translations> = {
  en: {
    // Auth & Splash
    appName: 'PRANA',
    appSubtitle: 'Yoga & Mindfulness Sanctuary',
    welcomeHeading: 'Connect with your inner self and nearby studios',
    welcomeSubheading: 'Discover conscious yoga spaces, book mindful flows, and cultivate daily balance.',
    signIn: 'Sign In',
    createAccount: 'Create Account',
    continueWithGoogle: 'Continue with Google',
    continueWithApple: 'Continue with Apple',
    emailLabel: 'Email Address',
    emailPlaceholder: 'your.name@example.com',
    passwordLabel: 'Password',
    passwordPlaceholder: '••••••••',
    confirmPasswordLabel: 'Confirm Password',
    fullNameLabel: 'Full Name',
    fullNamePlaceholder: 'Sophia Earth',
    rememberMe: 'Remember me',
    forgotPassword: 'Forgot password?',
    passwordStrengthWeak: 'Weak password',
    passwordStrengthMedium: 'Medium strength',
    passwordStrengthStrong: 'Strong password',
    reqLength: 'At least 8 characters',
    reqNumber: 'At least 1 number',
    reqSpecial: 'At least 1 special symbol',
    acceptTerms: 'I agree to the Terms of Service and Privacy Policy',
    recoverPasswordTitle: 'Reset Password',
    recoverPasswordSub: 'Enter your registered email to receive a recovery link.',
    sendRecoveryLink: 'Send Recovery Link',
    backToLogin: 'Back to Login',
    recoverySentTitle: 'Check Your Inbox 📩',
    recoverySentMsg: 'We sent a password reset link to your email.',

    // Navigation
    navHome: 'Home',
    navDiscover: 'Discover',
    navSchedule: 'Schedule',
    navPractice: 'Practice Flow',
    navProfile: 'Profile',

    // Home
    namasteGreeting: 'Namaste',
    streakBadge: 'Day Flow',
    upcomingBooking: 'Upcoming Session',
    checkInQr: 'Scan QR Check-In',
    recommendedStudios: 'Recommended Studios',
    nearbyStudios: 'Nearby Studios',
    upcomingWorkshops: 'Upcoming Workshops',
    dailyWisdomTitle: 'Daily Practice Journey',
    dailyWisdomSub: 'Take 3 deep conscious breaths before starting your day.',

    // Discover
    searchPlaceholder: 'Search studio, city or instructor...',
    radiusFilter: 'Distance Radius',
    allCategories: 'All Styles',
    openToday: 'Open Today',
    workshopsOnly: 'Workshops',
    sortBy: 'Sort By',
    sortDistance: 'Distance',
    sortRating: 'Highest Rating',
    sortPopular: 'Most Popular',

    // Studio Details
    overviewTab: 'Overview',
    classesTab: 'Classes',
    workshopsTab: 'Workshops',
    reviewsTab: 'Reviews',
    amenitiesTitle: 'Amenities & Facilities',
    businessHours: 'Business Hours',
    callStudio: 'Call Studio',
    whatsappStudio: 'WhatsApp',
    getDirections: 'Directions',
    bookClassBtn: 'Book Session',
    joinWaitlistBtn: 'Join Waitlist',
    fullCapacity: 'Class Full',
    spotsRemaining: 'spots left',

    // Schedule & Booking
    scheduleTitle: 'Studio Schedule',
    allInstructors: 'All Instructors',
    bookingConfirmed: 'Booking Confirmed!',
    waitlistJoined: 'Joined Waitlist',
    cancelBooking: 'Cancel Booking',

    // Practice Flow
    practiceJourneyTitle: 'Your Practice Flow',
    completedSessions: 'Sessions Completed',
    totalHours: 'Practice Hours',
    currentStreak: 'Current Streak',
    chakraAchievements: 'Chakra Journey',

    // Profile & Settings
    profileTitle: 'Profile & Settings',
    savedStudios: 'Saved Studios',
    darkTheme: 'Dark Mode',
    languageSetting: 'Language',
    notificationsSetting: 'Push Notifications',
    locationSetting: 'Location Access',
    emergencyContact: 'Emergency Contact',
    helpCenter: 'Help & Support',
    privacyPolicy: 'Privacy Policy',
    termsOfService: 'Terms of Service',
    logoutBtn: 'Log Out',
  },
  'pt-BR': {
    // Auth & Splash
    appName: 'PRANA',
    appSubtitle: 'Santuário de Yoga & Mindfulness',
    welcomeHeading: 'Conecte-se com sua essência e estúdios próximos',
    welcomeSubheading: 'Descubra espaços conscientes, agende aulas e cultive o equilíbrio diário.',
    signIn: 'Entrar',
    createAccount: 'Criar Conta',
    continueWithGoogle: 'Continuar com Google',
    continueWithApple: 'Continuar com Apple',
    emailLabel: 'E-mail',
    emailPlaceholder: 'seu.nome@exemplo.com',
    passwordLabel: 'Senha',
    passwordPlaceholder: '••••••••',
    confirmPasswordLabel: 'Confirmar Senha',
    fullNameLabel: 'Nome Completo',
    fullNamePlaceholder: 'Sofia Silva',
    rememberMe: 'Lembrar de mim',
    forgotPassword: 'Esqueceu a senha?',
    passwordStrengthWeak: 'Senha fraca',
    passwordStrengthMedium: 'Força média',
    passwordStrengthStrong: 'Senha forte',
    reqLength: 'Pelo menos 8 caracteres',
    reqNumber: 'Pelo menos 1 número',
    reqSpecial: 'Pelo menos 1 símbolo especial',
    acceptTerms: 'Concordo com os Termos de Serviço e Política de Privacidade',
    recoverPasswordTitle: 'Recuperar Senha',
    recoverPasswordSub: 'Digite seu e-mail cadastrado para receber um link de recuperação.',
    sendRecoveryLink: 'Enviar Link de Recuperação',
    backToLogin: 'Voltar para o Login',
    recoverySentTitle: 'Verifique seu E-mail 📩',
    recoverySentMsg: 'Enviamos um link de redefinição para o seu e-mail.',

    // Navigation
    navHome: 'Início',
    navDiscover: 'Explorar',
    navSchedule: 'Agenda',
    navPractice: 'Jornada',
    navProfile: 'Perfil',

    // Home
    namasteGreeting: 'Namastê',
    streakBadge: 'Dias de Flow',
    upcomingBooking: 'Próxima Aula',
    checkInQr: 'Check-In via QR Code',
    recommendedStudios: 'Estúdios Recomendados',
    nearbyStudios: 'Estúdios Próximos',
    upcomingWorkshops: 'Workshops em Destaque',
    dailyWisdomTitle: 'Jornada Diária de Prática',
    dailyWisdomSub: 'Faça 3 respirações conscientes antes de iniciar o seu dia.',

    // Discover
    searchPlaceholder: 'Buscar estúdio, cidade ou instrutor...',
    radiusFilter: 'Raio de Distância',
    allCategories: 'Todos os Estilos',
    openToday: 'Aberto Hoje',
    workshopsOnly: 'Workshops',
    sortBy: 'Ordenar Por',
    sortDistance: 'Distância',
    sortRating: 'Melhor Avaliados',
    sortPopular: 'Mais Populares',

    // Studio Details
    overviewTab: 'Visão Geral',
    classesTab: 'Aulas',
    workshopsTab: 'Workshops',
    reviewsTab: 'Avaliações',
    amenitiesTitle: 'Comodidades & Infraestrutura',
    businessHours: 'Horário de Funcionamento',
    callStudio: 'Ligar para Estúdio',
    whatsappStudio: 'WhatsApp',
    getDirections: 'Como Chegar',
    bookClassBtn: 'Reservar Aula',
    joinWaitlistBtn: 'Entrar na Fila de Espera',
    fullCapacity: 'Aula Lotada',
    spotsRemaining: 'vagas restantes',

    // Schedule & Booking
    scheduleTitle: 'Agenda de Aulas',
    allInstructors: 'Todos os Instrutores',
    bookingConfirmed: 'Reserva Confirmada!',
    waitlistJoined: 'Entrou na Fila de Espera',
    cancelBooking: 'Cancelar Reserva',

    // Practice Flow
    practiceJourneyTitle: 'Sua Jornada de Prática',
    completedSessions: 'Aulas Concluídas',
    totalHours: 'Horas de Prática',
    currentStreak: 'Sequência Atual',
    chakraAchievements: 'Conquistas dos Chakras',

    // Profile & Settings
    profileTitle: 'Perfil & Configurações',
    savedStudios: 'Estúdios Salvos',
    darkTheme: 'Modo Escuro',
    languageSetting: 'Idioma',
    notificationsSetting: 'Notificações Push',
    locationSetting: 'Acesso à Localização',
    emergencyContact: 'Contato de Emergência',
    helpCenter: 'Ajuda & Suporte',
    privacyPolicy: 'Política de Privacidade',
    termsOfService: 'Termos de Serviço',
    logoutBtn: 'Sair da Conta',
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>('en');

  useEffect(() => {
    const saved = localStorage.getItem('prana_lang') as Language;
    if (saved === 'en' || saved === 'pt-BR') {
      setLanguageState(saved);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('prana_lang', lang);
  };

  const t = (key: string): string => {
    return translations[language][key] || translations['en'][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
