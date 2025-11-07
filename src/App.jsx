import { useState } from 'react'
import './App.css'

const MenuIcon = ({ className }) => (
  <svg className={className} stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"></path>
  </svg>
);

const DashboardIcon = () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg>
);

const FormIcon = () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
);

const SettingsIcon = () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.096 2.572-1.065z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
);

const ChevronLeftIcon = () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
);

const ChevronRightIcon = () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
);


// --- Componente de Breadcrumb ---
const Breadcrumb = ({ activeViewLabel }) => (
    <div className="bg-white p-4 shadow-sm rounded-lg mb-6">
        <nav className="flex" aria-label="Breadcrumb">
            <ol className="inline-flex items-center space-x-1 md:space-x-2 rtl:space-x-reverse">
                <li className="inline-flex items-center">
                    <a href="#" className="inline-flex items-center text-sm font-medium text-gray-700 hover:text-blue-600">
                        <svg className="w-4 h-4 mr-2.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                            <path d="m19.707 9.293-2-2-7-7a1 1 0 0 0-1.414 0l-7 7-2 2a1 1 0 0 0 1.414 1.414L2 10.414V18a2 2 0 0 0 2 2h3a1 1 0 0 0 1-1v-4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v4a1 1 0 0 0 1 1h3a2 2 0 0 0 2-2v-7.586l.293.293a1 1 0 0 0 1.414-1.414Z"/>
                        </svg>
                        Início
                    </a>
                </li>
                <li>
                    <div className="flex items-center">
                        <svg className="rtl:rotate-180 w-3 h-3 text-gray-400 mx-1" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 6 10">
                            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 9 4-4-4-4"/>
                        </svg>
                        <span className="ms-1 text-sm font-medium text-gray-500 md:ms-2">{activeViewLabel}</span>
                    </div>
                </li>
            </ol>
        </nav>
    </div>
);


// --- Componentes de Conteúdo ---

const DashboardView = () => (
    <div>
        <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
        <p className="mt-4 text-gray-600">Bem-vindo ao seu painel de controle. Aqui você pode ver um resumo das suas atividades.</p>
    </div>
);

const SettingsView = () => (
    <div>
        <h1 className="text-3xl font-bold text-gray-800">Configurações</h1>
        <p className="mt-4 text-gray-600">Ajuste as configurações da sua conta e preferências da aplicação.</p>
    </div>
);

const FormView = () => {
    const [formData, setFormData] = useState({ name: '', email: '', password: '', receiveNewsletter: true });
    const [message, setMessage] = useState(null);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prevState => ({ ...prevState, [name]: type === 'checkbox' ? checked : value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setMessage({ type: 'success', text: `Formulário enviado com sucesso, ${formData.name}!` });
        setTimeout(() => setMessage(null), 5000);
    };

    return (
        <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-lg p-6 sm:p-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6">Formulário de Cadastro</h1>
            {message && <div className={`p-4 mb-6 rounded-lg ${message.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>{message.text}</div>}
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Nome Completo</label>
                    <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition" placeholder="Seu nome" />
                </div>
                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition" placeholder="seu@email.com" />
                </div>
                <div>
                    <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">Senha</label>
                    <input type="password" id="password" name="password" value={formData.password} onChange={handleChange} required minLength="6" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition" placeholder="••••••••" />
                </div>
                <div className="flex items-center">
                    <input id="receiveNewsletter" name="receiveNewsletter" type="checkbox" checked={formData.receiveNewsletter} onChange={handleChange} className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500" />
                    <label htmlFor="receiveNewsletter" className="ml-2 block text-sm text-gray-900">Desejo receber a newsletter</label>
                </div>
                <div>
                    <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors">Enviar Cadastro</button>
                </div>
            </form>
        </div>
    );
};


// --- Componente do Menu Lateral ---

const SideMenu = ({ activeView, setActiveView, menuItems, isCollapsed, setIsCollapsed }) => {
    return (
        <aside className={`bg-gray-800 text-gray-200 flex-shrink-0 flex flex-col transition-all duration-300 ease-in-out ${isCollapsed ? 'w-20' : 'w-64'}`}>
            <div className="h-16 flex items-center justify-center bg-gray-900 flex-shrink-0">
                {!isCollapsed && <h2 className="text-xl font-semibold text-white px-4">Meu App</h2>}
                {isCollapsed && <h2 className="text-xl font-semibold text-white">MA</h2>}
            </div>
            
            <nav className="flex-grow p-2">
                <ul>
                    {menuItems.map(item => (
                        <li key={item.id} className="mb-2">
                            <button
                                onClick={() => setActiveView(item.id)}
                                className={`w-full flex items-center p-3 rounded-lg transition-colors duration-200 ${isCollapsed ? 'justify-center' : ''} ${ activeView === item.id ? 'bg-blue-600 text-white' : 'hover:bg-gray-700 hover:text-white'}`}
                                title={isCollapsed ? item.label : ''}
                            >
                                {item.icon}
                                <span className={`ml-3 font-medium transition-opacity duration-200 ${isCollapsed ? 'opacity-0 w-0' : 'opacity-100'}`}>{item.label}</span>
                            </button>
                        </li>
                    ))}
                </ul>
            </nav>

            <div className="p-2 border-t border-gray-700 flex-shrink-0">
                 <button
                    onClick={() => setIsCollapsed(!isCollapsed)}
                    className="w-full flex items-center justify-center p-3 rounded-lg hover:bg-gray-700"
                    title={isCollapsed ? 'Expandir menu' : 'Recolher menu'}
                >
                    {isCollapsed ? <ChevronRightIcon /> : <ChevronLeftIcon />}
                </button>
            </div>
        </aside>
    );
};


// --- Componente Principal da Aplicação ---

export default function App() {
    const [activeView, setActiveView] = useState('form');
    const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [isMenuCollapsed, setMenuCollapsed] = useState(false);

    const menuItems = [
        { id: 'dashboard', label: 'Dashboard', icon: <DashboardIcon /> },
        { id: 'nova-venda', label: 'Nova venda', icon: <DashboardIcon /> },
        { id: 'form', label: 'Formulário', icon: <FormIcon /> },
        { id: 'settings', label: 'Configurações', icon: <SettingsIcon /> },
    ];

    const activeViewLabel = menuItems.find(item => item.id === activeView)?.label || '';

    const renderContent = () => {
        switch (activeView) {
            case 'dashboard': return <DashboardView />;
            case 'form': return <FormView />;
            case 'settings': return <SettingsView />;
            case 'nova-venda': return <div className="text-2xl font-bold text-gray-800">Nova Venda</div>;
            default: return <FormView />;
        }
    };

    return (
        <div className="flex h-screen bg-gray-100 font-sans">
            {isMobileMenuOpen && <div className="fixed inset-0 bg-black opacity-50 z-20 lg:hidden" onClick={() => setMobileMenuOpen(false)}></div>}

            {/* Menu Lateral para Dispositivos Móveis (Overlay) */}
            <div className={`fixed lg:hidden inset-y-0 left-0 z-30 transition-transform duration-300 ease-in-out ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                 <SideMenu activeView={activeView} setActiveView={setActiveView} menuItems={menuItems} isCollapsed={false} setIsCollapsed={() => {}} />
            </div>
            
            {/* Menu Lateral para Telas Grandes (Recolhível) */}
            <div className="hidden lg:flex">
                <SideMenu activeView={activeView} setActiveView={setActiveView} menuItems={menuItems} isCollapsed={isMenuCollapsed} setIsCollapsed={setMenuCollapsed} />
            </div>

            <main className="flex-1 flex flex-col overflow-hidden">
                <header className="bg-white shadow-sm lg:hidden">
                    <div className="flex items-center justify-between p-4">
                        <button onClick={() => setMobileMenuOpen(!isMobileMenuOpen)} className="text-gray-500 focus:outline-none focus:text-gray-600">
                           <MenuIcon className="w-6 h-6" />
                        </button>
                        <h1 className="text-xl font-semibold text-gray-700">{activeViewLabel}</h1>
                        <div className="w-6"></div>
                    </div>
                </header>

                <div className="flex-1 overflow-y-auto p-4 sm:p-6">
                    <Breadcrumb activeViewLabel={activeViewLabel} />
                    {renderContent()}
                </div>
            </main>
        </div>
    );
}
