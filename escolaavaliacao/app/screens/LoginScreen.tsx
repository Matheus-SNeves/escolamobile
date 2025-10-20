import React, { useState, useCallback } from 'react';
import { LogOut, BookOpen } from 'lucide-react';
import { Button } from '../shared/components';
import { Professor, API_BASE_URL } from '../shared/types';

interface LoginScreenProps {
  onLogin: (professor: Professor) => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, senha }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Credenciais inválidas.');
      }

      const professorData = await response.json();
      onLogin({ id: professorData.id, nome: professorData.nome, email });

    } catch (err) {
      setError((err as Error).message);
      console.error('Erro de Login:', err);
    } finally {
      setLoading(false);
    }
  }, [email, senha, onLogin]);

  return (
    <div className="login-screen">
      <div className="login-container">
        <div className="login-header">
            <BookOpen className="login-icon" size={32} />
            <h1 className="login-title">Login do Professor</h1>
        </div>
        
        <form onSubmit={handleSubmit} className="form-group-spacing">
          <div className="form-group">
            <label htmlFor="email" className="form-label">Email</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="form-input"
              placeholder="seu.email@escola.com"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="senha" className="form-label">Senha</label>
            <input
              id="senha"
              type="password"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              required
              className="form-input"
              placeholder="********"
            />
          </div>

          {error && (
            <div className="alert-error" role="alert">
              {error}
            </div>
          )}

          <Button type="submit" variant="primary" icon={<LogOut size={20} />} disabled={loading} className="w-full">
            {loading ? 'Entrando...' : 'Entrar'}
          </Button>
        </form>
      </div>
    </div>
  );
};