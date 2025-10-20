import React, { useState, useEffect, useCallback } from 'react';
import { Users, Plus, Edit, Trash2 } from 'lucide-react';
import { Button, Modal } from '../shared/components';
import { TurmaForm } from '../forms/TurmaForm';
import { Professor, Turma, API_BASE_URL } from '../shared/types';

interface DashboardScreenProps {
  professor: Professor;
  onSelectTurma: (turma: Turma) => void;
}

export const DashboardScreen: React.FC<DashboardScreenProps> = ({ professor, onSelectTurma }) => {
  const [turmas, setTurmas] = useState<Turma[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [turmaToEdit, setTurmaToEdit] = useState<Partial<Turma>>({});

  const fetchTurmas = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_BASE_URL}/turmas`);
      if (!response.ok) {
        throw new Error('Erro ao carregar turmas.');
      }
      const allTurmas: Turma[] = await response.json();
      const professorTurmas = allTurmas.filter(t => t.professorId === professor.id);
      setTurmas(professorTurmas);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }, [professor.id]);

  useEffect(() => {
    fetchTurmas();
  }, [fetchTurmas]);

  const handleCreateOrUpdateTurma = (savedTurma: Turma) => {
      setTurmas(prev => {
          if (prev.some(t => t.id === savedTurma.id)) {
              return prev.map(t => (t.id === savedTurma.id ? savedTurma : t));
          } else {
              return [...prev, savedTurma];
          }
      });
      setIsModalOpen(false);
      setTurmaToEdit({});
  };
  
  const handleDeleteTurma = async (id: number) => {
    if (!window.confirm('Tem certeza que deseja excluir esta turma?')) return;
    
    try {
        const response = await fetch(`${API_BASE_URL}/turmas/${id}`, {
            method: 'DELETE',
        });

        if (!response.ok) {
            throw new Error('Erro ao excluir turma.');
        }

        setTurmas(prev => prev.filter(t => t.id !== id));
    } catch (err) {
        alert('Erro ao excluir: ' + (err as Error).message);
    }
  };

  const openCreateModal = () => {
      setTurmaToEdit({});
      setIsModalOpen(true);
  };

  const openEditModal = (turma: Turma) => {
      setTurmaToEdit(turma);
      setIsModalOpen(true);
  };


  if (loading) return <div className="loading-message">Carregando turmas...</div>;
  if (error) return <div className="error-message">Erro: {error}</div>;

  return (
    <div className="card-container">
      <div className="list-header">
        <h2 className="list-title">
            <Users className="list-icon" size={24} />
            Minhas Turmas
        </h2>
        <Button variant="primary" icon={<Plus size={18} />} onClick={openCreateModal}>
          Adicionar Nova Turma
        </Button>
      </div>

      <Modal 
        isOpen={isModalOpen} 
        title={turmaToEdit.id ? 'Editar Turma' : 'Criar Nova Turma'} 
        onClose={() => setIsModalOpen(false)}
      >
        <TurmaForm 
          initialTurma={turmaToEdit} 
          professorId={professor.id} 
          onSave={handleCreateOrUpdateTurma} 
          onClose={() => setIsModalOpen(false)}
        />
      </Modal>

      {turmas.length === 0 ? (
        <div className="empty-state">
          <p className="empty-state-text">Nenhuma turma encontrada. Comece adicionando uma!</p>
        </div>
      ) : (
        <ul className="list-spacing">
          {turmas.map((turma) => (
            <li 
              key={turma.id} 
              className="list-item"
            >
              <div className="list-item-content">
                <Users className="list-item-icon" size={20} />
                <span className="list-item-text">{turma.nomeTurma}</span>
              </div>
              <div className="list-item-actions">
                <Button variant="secondary" onClick={() => onSelectTurma(turma)} className="btn-small">
                  Ver Atividades
                </Button>
                <Button variant="secondary" icon={<Edit size={16} />} onClick={() => openEditModal(turma)} className="btn-small">
                  Editar
                </Button>
                <Button variant="danger" icon={<Trash2 size={16} />} onClick={() => handleDeleteTurma(turma.id)} className="btn-small">
                  Excluir
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};