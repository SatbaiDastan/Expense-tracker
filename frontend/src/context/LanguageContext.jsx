import React, { createContext, useContext, useState, useEffect } from 'react';

const translations = {
    en: {
        // Auth
        login: "Login",
        register: "Register",
        signIn: "Sign In",
        signUp: "Sign Up",
        createAccount: "Create Account",
        welcomeBack: "Welcome back",
        alreadyHaveAccount: "Already have an account?",
        dontHaveAccount: "Don't have an account?",
        username: "Username",
        email: "Email Address",
        password: "Password",
        rememberMe: "Remember for 30 days",
        forgotPassword: "Forgot password?",
        loginHere: "Login here",
        signupFree: "Sign up for free",
        successRedirect: "Success! Redirecting...",
        masterFinances: "Master Your Finances Today.",
        joinThousands: "Join thousands of users who track their daily expenses, analyze their spending habits, and save more money with ExpenseTracker.",
        realTimeAnalytics: "Real-time Analytics & Charts",
        secureAuth: "Secure JWT Authentication",
        customCategories: "Customizable Categories",
        livingTerms: "The goal isn't more money. The goal is living life on your terms.",
        quote1: "Control your money or it will control you.",
        quote2: "Beware of little expenses; a small leak will sink a great ship.",
        quote3: "Do not save what is left after spending, but spend what is left after saving.",
        enterDetails: "Please enter your details to sign in to your account.",
        forgotPasswordTitle: "Password Recovery",
        forgotPasswordDesc: "Enter your email to reset your password",
        newPassword: "New Password",
        resetPasswordBtn: "Update Password",
        passwordResetSuccess: "Password updated successfully!",
        backToLogin: "Back to login",
        profileTitle: "My Profile",
        profileRole: "Role",
        general: "General",
        security: "Security",
        dangerZone: "Danger Zone",
        currentPassword: "Current Password",
        updateProfile: "Update Profile",
        updateSuccess: "Profile updated successfully!",
        deleteAccount: "Delete Account",
        deleteAccountDesc: "Once you delete your account, there is no going back. Please be certain.",
        confirmDeleteAccount: "Are you sure you want to delete your account?",

        // Navbar
        overview: "Overview",
        myExpenses: "My Expenses",
        logout: "Logout",
        proPlan: "Pro Plan",

        // Dashboard
        financialInsights: "Financial Insights",
        trackingWealth: "Tracking your wealth, one expense at a time.",
        today: "Today",
        thisMonth: "This Month",
        thisYear: "This Year",
        totalSpending: "Total Spending",
        avgTransaction: "Avg Transaction",
        currentMonth: "Current Month",
        categoricalAnalysis: "Categorical Analysis",
        spendingTimeline: "Spending Timeline",

        // Expenses
        transactions: "Transactions",
        detailedHistory: "Detailed history of your monthly spending.",
        newExpense: "New Expense",
        searchPlaceholder: "Search by title or vendor...",
        latestFirst: "Latest First",
        highestAmount: "Highest Amount",
        description: "Description",
        category: "Category",
        date: "Date",
        amount: "Amount",
        actions: "Actions",
        noTransactions: "No transactions found",
        modify: "Modify",
        create: "Create",
        transaction: "Transaction",
        captureDetails: "Capture the details of your spending.",
        title: "Title",
        notes: "Notes",
        noNotes: "No notes",
        cancel: "Cancel",
        update: "Update",
        areYouSure: "Are you sure you want to delete this expense?",
        deleteFailed: "Delete failed",
        adjustFilters: "Try adjusting your filters or search term",
        registrationFailed: "Registration failed",

        // Currency
        currency: "Currency",
        selectCurrency: "Select Currency",
        currencyUpdated: "Currency updated successfully",
        currencyError: "Error updating currency",

        // Budgets
        monthlyLimits: "Monthly Limits",
        setSpendingBoundaries: "Set your spending boundaries for each category.",
        newBudget: "New Budget",
        limitAmount: "Limit Amount ($)",
        month: "Month",
        setLimit: "Set Limit",
        noBudgetsSet: "No budgets set yet.",
        monthlyLimit: "Monthly Limit",

        // Categories
        All: "All",
        Food: "Food",
        Transport: "Transport",
        Main: "Main",
        Entertainment: "Entertainment",
        Shopping: "Shopping",
        Health: "Health",
        Education: "Education",
        Other: "Other"
    },
    ru: {
        // Auth
        login: "Вход",
        register: "Регистрация",
        signIn: "Войти",
        signUp: "Зарегистрироваться",
        createAccount: "Создать аккаунт",
        welcomeBack: "С возвращением",
        alreadyHaveAccount: "Уже есть аккаунт?",
        dontHaveAccount: "Нет аккаунта?",
        username: "Имя пользователя",
        email: "Электронная почта",
        password: "Пароль",
        rememberMe: "Запомнить на 30 дней",
        forgotPassword: "Забыли пароль?",
        loginHere: "Войти здесь",
        signupFree: "Зарегистрироваться бесплатно",
        successRedirect: "Успех! Перенаправление...",
        masterFinances: "Управляйте финансами сегодня.",
        joinThousands: "Присоединяйтесь к тысячам пользователей, которые отслеживают расходы и экономят с ExpenseTracker.",
        realTimeAnalytics: "Аналитика и графики в реальном времени",
        secureAuth: "Безопасная JWT-авторизация",
        customCategories: "Настраиваемые категории",
        livingTerms: "Цель не в деньгах. Цель в том, чтобы жить по своим правилам.",
        quote1: "Управляйте своими деньгами, иначе они будут управлять вами.",
        quote2: "Опасайтесь мелких напрасных расходов, ибо маленькая течь может потопить большой корабль.",
        quote3: "Сначала отложите на сбережения, а потом тратьте то, что осталось.",
        enterDetails: "Пожалуйста, введите свои данные для входа в аккаунт.",
        forgotPasswordTitle: "Восстановление пароля",
        forgotPasswordDesc: "Введите email для сброса пароля",
        newPassword: "Новый пароль",
        resetPasswordBtn: "Обновить пароль",
        passwordResetSuccess: "Пароль успешно обновлен!",
        backToLogin: "Вернуться ко входу",
        profileTitle: "Мой Профиль",
        profileRole: "Роль",
        general: "Общие",
        security: "Безопасность",
        dangerZone: "Опасная зона",
        currentPassword: "Текущий пароль",
        updateProfile: "Обновить профиль",
        updateSuccess: "Профиль успешно обновлен!",
        deleteAccount: "Удалить аккаунт",
        deleteAccountDesc: "После удаления аккаунта пути назад не будет. Пожалуйста, будьте уверены.",
        confirmDeleteAccount: "Вы уверены, что хотите удалить свой аккаунт?",

        // Navbar
        overview: "Обзор",
        myExpenses: "Мои расходы",
        logout: "Выйти",
        proPlan: "Pro Тариф",

        // Dashboard
        financialInsights: "Финансовая статистика",
        trackingWealth: "Отслеживание вашего благосостояния шаг за шагом.",
        today: "Сегодня",
        thisMonth: "Этот месяц",
        thisYear: "Этот год",
        totalSpending: "Общие расходы",
        avgTransaction: "Средний чек",
        currentMonth: "Текущий месяц",
        categoricalAnalysis: "Анализ по категориям",
        spendingTimeline: "График расходов",

        // Expenses
        transactions: "Транзакции",
        detailedHistory: "Подробная история ваших расходов за месяц.",
        newExpense: "Новый расход",
        searchPlaceholder: "Поиск по названию или описанию...",
        latestFirst: "Сначала новые",
        highestAmount: "Сначала дорогие",
        description: "Описание",
        category: "Категория",
        date: "Дата",
        amount: "Сумма",
        actions: "Действия",
        noTransactions: "Транзакции не найдены",
        modify: "Изменить",
        create: "Создать",
        transaction: "Транзакцию",
        captureDetails: "Укажите детали вашего расхода.",
        title: "Название",
        notes: "Заметки",
        noNotes: "Заметок нет",
        cancel: "Отмена",
        update: "Обновить",
        areYouSure: "Вы уверены, что хотите удалить этот расход?",
        deleteFailed: "Ошибка удаления",
        adjustFilters: "Попробуйте изменить фильтры или текст поиска",
        registrationFailed: "Ошибка регистрации",

        // Categories
        All: "Все",
        Food: "Еда",
        Transport: "Транспорт",
        Main: "Основное",
        Entertainment: "Развлечения",
        Shopping: "Шопинг",
        Health: "Здоровье",
        Education: "Образование",
        Other: "Другое",

        // Currency
        currency: "Валюта",
        selectCurrency: "Выберите валюту",
        currencyUpdated: "Валюта успешно обновлена",
        currencyError: "Ошибка обновления валюты",

        // Budgets
        monthlyLimits: "Ежемесячные лимиты",
        setSpendingBoundaries: "Установите границы расходов для каждой категории.",
        newBudget: "Новый бюджет",
        limitAmount: "Лимит суммы ($)",
        month: "Месяц",
        setLimit: "Установить лимит",
        noBudgetsSet: "Бюджеты еще не установлены.",
        monthlyLimit: "Ежемесячный лимит",

        // Categories
        All: "Все",
        Food: "Еда",
        Transport: "Транспорт",
        Main: "Основное",
        Entertainment: "Развлечения",
        Shopping: "Шопинг",
        Health: "Здоровье",
        Education: "Образование",
        Other: "Другое"
    },
    kk: {
        // Auth
        login: "Кіру",
        register: "Тіркелу",
        signIn: "Жүйеге кіру",
        signUp: "Тіркелу",
        createAccount: "Тіркелгі жасау",
        welcomeBack: "Қош келдіңіз",
        alreadyHaveAccount: "Тіркелгіңіз бар ма?",
        dontHaveAccount: "Тіркелгіңіз жоқ па?",
        username: "Пайдаланушы аты",
        email: "Электрондық пошта",
        password: "Құпия сөз",
        rememberMe: "30 күнге есте сақтау",
        forgotPassword: "Құпия сөзді ұмыттыңыз ба?",
        loginHere: "Осында кіріңіз",
        signupFree: "Тегін тіркеліңіз",
        successRedirect: "Сәтті! Бағытталуда...",
        masterFinances: "Қаржыңызды бүгін басқарыңыз.",
        joinThousands: "ExpenseTracker арқылы шығындарын қадағалап, ақша үнемдейтін мыңдаған пайдаланушыларға қосылыңыз.",
        realTimeAnalytics: "Нақты уақыттағы талдау және графиктер",
        secureAuth: "Қауіпсіз JWT аутентификациясы",
        customCategories: "Реттелетін санаттар",
        livingTerms: "Мақсат көбірек ақшада емес. Мақсат — өз ережелеріңізбен өмір сүру.",
        quote1: "Ақшаңызды басқарыңыз, әйтпесе ол сізді басқарады.",
        quote2: "Кішкентай шығындардан сақтаныңыз, кішкентай тесік үлкен кемені батыруы мүмкін.",
        quote3: "Ақша жұмсағаннан кейін қалғанын үнемдемеңіз, үнемдеп болғаннан кейін қалғанын жұмсаңыз.",
        enterDetails: "Тіркелгіңізге кіру үшін мәліметтерді енгізіңіз.",
        profileTitle: "Менің профилім",
        profileRole: "Рөлі",
        general: "Жалпы",
        security: "Қауіпсіздік",
        dangerZone: "Қауіпті аймақ",
        currentPassword: "Ағымдағы құпия сөз",
        updateProfile: "Профильді жаңарту",
        updateSuccess: "Профиль сәтті жаңартылды!",
        deleteAccount: "Тіркелгіні жою",
        deleteAccountDesc: "Тіркелгіні жойғаннан кейін оны қайтару мүмкін емес. Сенімді болыңыз.",
        confirmDeleteAccount: "Тіркелгіңізді жоюға сенімдісіз бе?",

        // Navbar
        overview: "Шолу",
        myExpenses: "Менің шығындарым",
        logout: "Шығу",
        proPlan: "Pro Тарифі",

        // Dashboard
        financialInsights: "Қаржылық талдау",
        trackingWealth: "Сіздің байлығыңызды кезең-кезеңімен қадағалау.",
        today: "Бүгін",
        thisMonth: "Осы ай",
        thisYear: "Осы жыл",
        totalSpending: "Жалпы шығындар",
        avgTransaction: "Орташа шығын",
        currentMonth: "Ағымдағы ай",
        categoricalAnalysis: "Санаттар бойынша талдау",
        spendingTimeline: "Шығындар графигі",

        // Expenses
        transactions: "Транзакциялар",
        detailedHistory: "Айлық шығындарыңыздың толық тарихы.",
        newExpense: "Жаңа шығын",
        searchPlaceholder: "Атауы немесе сипаттамасы бойынша іздеу...",
        latestFirst: "Алдымен жаңасы",
        highestAmount: "Алдымен қымбаты",
        description: "Сипаттама",
        category: "Санат",
        date: "Күні",
        amount: "Сомасы",
        actions: "Әрекеттер",
        noTransactions: "Транзакциялар табылмады",
        modify: "Өзгерту",
        create: "Жасау",
        transaction: "Транзакцияны",
        captureDetails: "Шығындарыңыздың егжей-тегжейін көрсетіңіз.",
        title: "Атауы",
        notes: "Жазбалар",
        noNotes: "Жазбалар жоқ",
        cancel: "Бас тарту",
        update: "Жаңарту",
        areYouSure: "Бұл шығынды жоюға сенімдісіз бе?",
        deleteFailed: "Жою сәтсіз аяқталды",
        adjustFilters: "Сүзгілерді немесе іздеу сөзін өзгертіп көріңіз",
        registrationFailed: "Тіркелу сәтсіз аяқталды",

        // Currency
        currency: "Валюта",
        selectCurrency: "Валютаны таңдаңыз",
        currencyUpdated: "Валюта сәтті жаңартылды",
        currencyError: "Валютаны жаңарту қатесі",

        // Budgets
        monthlyLimits: "Айлық шегі",
        setSpendingBoundaries: "Әрбір санат бойынша шығын шегін орнату.",
        newBudget: "Жаңа бюджет",
        limitAmount: "Шегі сомасы ($)",
        month: "Ай",
        setLimit: "Шегі орнату",
        noBudgetsSet: "Бюджеттер әлі орнатылмаған.",
        monthlyLimit: "Айлық шегі",

        // Categories
        All: "Барлығы",
        Food: "Тамақ",
        Transport: "Көлік",
        Main: "Негізгі",
        Entertainment: "Ойын-сауық",
        Shopping: "Шопинг",
        Health: "Денсаулық",
        Education: "Білім",
        Other: "Басқа"
    }
};

const LanguageContext = createContext(null);

export const LanguageProvider = ({ children }) => {
    const [lang, setLang] = useState(() => localStorage.getItem('lang') || 'ru');

    useEffect(() => {
        localStorage.setItem('lang', lang);
    }, [lang]);

    const t = (key) => {
        return translations[lang][key] || key;
    };

    const changeLanguage = (newLang) => {
        setLang(newLang);
    };

    return (
        <LanguageContext.Provider value={{ lang, changeLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => useContext(LanguageContext);
