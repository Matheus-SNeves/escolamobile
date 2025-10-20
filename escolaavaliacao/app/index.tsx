import React, { useState } from 'react';
import { LogOut, Home } from 'lucide-react';

import { Button } from './shared/components';
import { Professor, Turma, Screen } from './shared/types';
import { LoginScreen } from './screens/LoginScreen';
import { DashboardScreen } from './screens/DashboardScreen';
import { AtividadeScreen } from './screens/AtividadeScreen';

export default function App() {
  const [professor, setProfessor] = useState<Professor | null>(null);
  const [currentScreen, setCurrentScreen] = useState<Screen>('login');
  const [selectedTurma, setSelectedTurma] = useState<Turma | null>(null);

  const handleLogin = (prof: Professor) => {
    setProfessor(prof);
    setCurrentScreen('dashboard');
  };

  const handleLogout = () => {
    setProfessor(null);
    setCurrentScreen('login');
    setSelectedTurma(null);
  };

  const handleSelectTurma = (turma: Turma) => {
    setSelectedTurma(turma);
    setCurrentScreen('atividades');
  };

  const handleBackToDashboard = () => {
    setSelectedTurma(null);
    setCurrentScreen('dashboard');
  };

  const renderHeader = () => {
    if (currentScreen === 'login' || !professor) return null;

    return (
      <header className="app-header">
        <div className="header-brand">
          <Home size={28} />
          <h1 className="header-title">Portal do Professor</h1>
        </div>
        <div className="header-actions">
          <span className="header-welcome-text">Bem-vindo(a), {professor.nome}!</span>
          <Button variant="danger" icon={<LogOut size={18} />} onClick={handleLogout} className="btn-header-danger">
            Sair
          </Button>
        </div>
      </header>
    );
  };

  const renderContent = () => {
    if (currentScreen === 'login') {
      return <LoginScreen onLogin={handleLogin} />;
    }

    if (!professor) {
        return <div className="error-message large">Erro: Professor não logado.</div>;
    }

    if (currentScreen === 'dashboard') {
      return <DashboardScreen professor={professor} onSelectTurma={handleSelectTurma} />;
    }

    if (currentScreen === 'atividades' && selectedTurma) {
      return <AtividadeScreen turma={selectedTurma} onBack={handleBackToDashboard} />;
    }
    
    return <div className="error-message large">Página não encontrada.</div>;
  };

  return (
    <div className="app-root">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300..900&display=swap');
        
        :root {
            --color-primary: #0056b3; 
            --color-primary-dark: #004488; 
            --color-primary-darker: #003366; 
            --color-success: #28a745; 
            --color-danger: #dc3545; 
            --color-gray-light: #f8f9fa; 
            --color-gray-medium: #e9ecef; 
            --color-gray-dark: #6c757d; 
            --color-text-dark: #343a40; 
        }
        
        .app-root {
            min-height: 100vh;
            background-color: var(--color-gray-light);
            font-family: 'Inter', sans-serif;
            font-weight: 400; 
        }

        .app-header {
            padding: 0.75rem 1rem; 
            background-color: var(--color-primary-darker); 
            box-shadow: 0 2px 4px rgba(0,0,0,0.1); 
            color: white;
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1.5rem; 
        }
        
        @media (min-width: 640px) { 
            .app-header {
                padding: 1rem 2rem; 
                margin-bottom: 2rem; 
            }
        }
        
        .header-brand {
            display: flex;
            align-items: center;
            gap: 0.5rem; 
        }

        .header-title {
            font-size: 1.1rem; 
            font-weight: 700;
        }
        @media (min-width: 640px) {
             .header-title {
                font-size: 1.25rem;
            }
        }

        .header-actions {
            display: flex;
            align-items: center;
            gap: 0.5rem; 
        }
        
        .header-welcome-text {
            font-size: 0.875rem;
            font-weight: 500;
            display: none; 
        }
        @media (min-width: 640px) {
            .header-welcome-text {
                display: inline;
            }
        }

        .app-main {
            max-width: 70rem; 
            margin-left: auto;
            margin-right: auto;
            padding: 0 1rem 1.5rem 1rem; 
        }
        @media (min-width: 640px) {
            .app-main {
                padding: 0 2rem 2.5rem 2rem; 
            }
        }


        .btn-base {
            padding: 0.5rem 1rem; 
            border-radius: 0.25rem; 
            font-weight: 500; 
            transition: all 0.2s;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 0.5rem;
            box-shadow: none; 
            cursor: pointer;
            border: 1px solid transparent; 
            font-size: 0.9rem; 
        }

        .btn-small {
            padding: 0.35rem 0.75rem !important; 
            font-size: 0.75rem; 
            font-weight: 600;
        }


        .btn-primary {
            background-color: var(--color-primary);
            color: white;
            border-color: var(--color-primary);
        }
        .btn-primary:hover:not(:disabled) {
            background-color: var(--color-primary-dark);
            border-color: var(--color-primary-dark);
        }

        .btn-secondary {
            background-color: white;
            color: var(--color-text-dark);
            border-color: var(--color-gray-medium);
        }
        .btn-secondary:hover:not(:disabled) {
            background-color: var(--color-gray-medium);
            border-color: var(--color-gray-medium);
        }

        .btn-danger {
            background-color: var(--color-danger);
            color: white;
            border-color: var(--color-danger);
        }
        .btn-danger:hover:not(:disabled) {
            background-color: #bd2130;
            border-color: #bd2130;
        }
        
        .btn-success {
            background-color: var(--color-success);
            color: white;
            border-color: var(--color-success);
        }
        .btn-success:hover:not(:disabled) {
            background-color: #1e7e34;
            border-color: #1e7e34;
        }

        .btn-header-danger {
            background-color: #dc3545 !important;
            border-color: #dc3545 !important;
            box-shadow: none !important;
        }
        .btn-header-danger:hover:not(:disabled) {
            background-color: #bd2130 !important;
        }

        .card-container {
            padding: 1rem; 
            background-color: white;
            border-radius: 0.5rem; 
            box-shadow: 0 0 0 1px rgba(0,0,0,0.05), 0 1px 3px rgba(0,0,0,0.08); 
        }
        @media (min-width: 640px) {
            .card-container {
                padding: 2rem; 
            }
        }

        .list-header {
            display: flex;
            flex-direction: column; 
            justify-content: space-between;
            align-items: flex-start;
            margin-bottom: 1rem;
            padding-bottom: 0.5rem;
            border-bottom: 2px solid var(--color-gray-medium); 
            gap: 0.75rem; 
        }
        @media (min-width: 640px) {
            .list-header {
                flex-direction: row; 
                align-items: center;
            }
        }


        .list-title {
            font-size: 1.5rem; 
            font-weight: 700;
            color: var(--color-text-dark);
            display: flex;
            align-items: center;
        }

        .list-icon {
            margin-right: 0.5rem;
            color: var(--color-primary);
        }
        
        .list-spacing {
            display: flex;
            flex-direction: column;
            gap: 0.75rem;
            padding: 0;
            margin: 0;
            list-style: none;
        }

        .list-item {
            display: flex;
            flex-direction: column; 
            align-items: flex-start;
            justify-content: space-between;
            padding: 0.75rem 1rem; 
            background-color: white; 
            border: 1px solid #ced4da; 
            border-radius: 0.25rem;
            transition: all 0.2s;
        }
        
        @media (min-width: 768px) {
            .list-item {
                flex-direction: row; 
                align-items: center;
            }
        }
        
        .list-item:hover {
            background-color: #f0f0f0; 
            border-color: var(--color-primary);
            box-shadow: 0 0 0 1px var(--color-primary-dark); 
        }

        .list-item-content {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            margin-bottom: 0.5rem; 
        }
        @media (min-width: 768px) {
            .list-item-content {
                 margin-bottom: 0;
            }
        }


        .list-item-icon {
            color: var(--color-primary);
        }

        .list-item-text {
            font-weight: 600;
            color: var(--color-text-dark);
        }

        .list-item-actions {
            display: flex;
            gap: 0.5rem;
            flex-wrap: wrap; 
        }
        @media (min-width: 768px) {
             .list-item-actions {
                flex-wrap: nowrap;
             }
        }
        
        .list-item-activity {
            flex-direction: column;
            align-items: flex-start;
        }

        .activity-content {
            margin-bottom: 0.5rem;
            margin-right: 1rem;
        }
        @media (min-width: 768px) {
            .activity-content {
                margin-bottom: 0;
            }
        }
        
        .form-group-spacing {
            display: flex;
            flex-direction: column;
            gap: 1.2rem; 
        }
        
        .form-input, .form-textarea {
            padding: 0.5rem 0.75rem; 
            border: 1px solid #ced4da; 
            border-radius: 0.25rem;
        }

        .form-actions {
            display: flex;
            flex-direction: column-reverse; 
            gap: 0.75rem;
        }
        @media (min-width: 480px) { 
            .form-actions {
                flex-direction: row;
                justify-content: flex-end;
            }
        }


        .login-screen {
            min-height: 100vh;
            background-color: var(--color-gray-light);
            display: flex;
            align-items: flex-start; 
            justify-content: center;
            padding: 1rem;
        }
        @media (min-width: 640px) {
             .login-screen {
                align-items: center; 
            }
        }

        .login-container {
            width: 100%;
            max-width: 28rem; 
            background-color: white;
            padding: 1.5rem; 
            margin-top: 1rem; 
            border-radius: 0.5rem;
            box-shadow: 0 10px 25px rgba(0,0,0,0.15); 
        }
        @media (min-width: 640px) {
            .login-container {
                padding: 2.5rem;
                margin-top: 0;
            }
        }


        .login-title {
            font-size: 1.75rem;
            font-weight: 800;
        }
        @media (min-width: 640px) {
            .login-title {
                font-size: 2rem;
            }
        }

        .modal-overlay {
            padding: 0; 
        }

        .modal-content {
            width: 95%; 
            max-width: 32rem; 
        }
        
        .modal-header {
            padding: 1rem; 
        }
        
        .modal-body {
            padding: 1.25rem; 
        }

        .btn-back {
            margin-bottom: 1.2rem;
        }

        .w-full {
            width: 100%;
        }
      `}</style>
      {renderHeader()}
      <main className="app-main">
        {renderContent()}
      </main>
    </div>
  );
}