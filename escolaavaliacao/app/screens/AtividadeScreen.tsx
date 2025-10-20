import React, { useState, useEffect, useCallback } from 'react';
import { BookOpen, Plus, Edit, Trash2 } from 'lucide-react';
import { Button, Modal } from '../shared/components';
import { AtividadeForm } from '../forms/AtividadeForm';
import { Turma, Atividade, API_BASE_URL } from '../shared/types';

interface AtividadeScreenProps {
  turma: Turma;
  onBack: () => void;
}

export const AtividadeScreen: React.FC<AtividadeScreenProps> = ({ turma, onBack }) => {
  const [atividades, setAtividades] = useState<Atividade[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [atividadeToEdit, setAtividadeToEdit] = useState<Partial<Atividade>>({});

  const fetchAtividades = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_BASE_URL}/atividades`);
      if (!response.ok) {
        throw new Error('Erro ao carregar atividades.');
      }
      const allAtividades: Atividade[] = await response.json();
      const turmaAtividades = allAtividades.filter(a => a.turmaId === turma.id);
      setAtividades(turmaAtividades);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }, [turma.id]);

  useEffect(() => {
    fetchAtividades();
  }, [fetchAtividades]);

  const handleCreateOrUpdateAtividade = (savedAtividade: Atividade) => {
      setAtividades(prev => {
          if (prev.some(a => a.id === savedAtividade.id)) {
              return prev.map(a => (a.id === savedAtividade.id ? savedAtividade : a));
          } else {
              return [...prev, savedAtividade];
          }
      });
      setIsModalOpen(false);
      setAtividadeToEdit({});
  };

  const handleDeleteAtividade = async (id: number) => {
    if (!window.confirm('Tem certeza que deseja excluir esta atividade?')) return;
    
    try {
        const response = await fetch(`${API_BASE_URL}/atividades/${id}`, {
            method: 'DELETE',
        });

        if (!response.ok) {
            throw new Error('Erro ao excluir atividade.');
        }

        setAtividades(prev => prev.filter(a => a.id !== id));
    } catch (err) {
        alert('Erro ao excluir: ' + (err as Error).message);
    }
  };

  const openCreateModal = () => {
      setAtividadeToEdit({});
      setIsModalOpen(true);
  };

  const openEditModal = (atividade: Atividade) => {
      setAtividadeToEdit(atividade);
      setIsModalOpen(true);
  };

  if (loading) return <div className="loading-message">Carregando atividades...</div>;
  if (error) return <div className="error-message">Erro: {error}</div>;

  return (
    <div className="card-container">
        <Button variant="secondary" onClick={onBack} className="btn-back">
            &larr; Voltar para Turmas
        </Button>
      
      <div className="list-header border-bottom">
        <h2 className="list-title">
            <BookOpen className="list-icon" size={24} />
            Atividades da Turma: <span className="text-primary">{turma.nomeTurma}</span>
        </h2>
        <Button variant="primary" icon={<Plus size={18} />} onClick={openCreateModal}>
          Adicionar Nova Atividade
        </Button>
      </div>

      <Modal 
        isOpen={isModalOpen} 
        title={atividadeToEdit.id ? 'Editar Atividade' : 'Criar Nova Atividade'} 
        onClose={() => setIsModalOpen(false)}
      >
        <AtividadeForm 
          initialAtividade={atividadeToEdit} 
          turmaId={turma.id} 
          onSave={handleCreateOrUpdateAtividade} 
          onClose={() => setIsModalOpen(false)}
        />
      </Modal>

      {atividades.length === 0 ? (
        <div className="empty-state">
          <p className="empty-state-text">Nenhuma atividade registrada para esta turma.</p>
        </div>
      ) : (
        <ul className="list-spacing">
          {atividades.map((atividade) => (
            <li 
              key={atividade.id} 
              className="list-item list-item-activity"
            >
              <div className="activity-content">
                <p className="activity-id">ID: {atividade.id}</p>
                <p className="activity-description">{atividade.descricao}</p>
              </div>
              <div className="list-item-actions">
                <Button variant="secondary" icon={<Edit size={16} />} onClick={() => openEditModal(atividade)} className="btn-small">
                  Editar
                </Button>
                <Button variant="danger" icon={<Trash2 size={16} />} onClick={() => handleDeleteAtividade(atividade.id)} className="btn-small">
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