import React, { useState, useMemo } from 'react';
import { Save } from 'lucide-react';
import { Button } from '../shared/components';
import { Turma, API_BASE_URL } from '../shared/types';

interface TurmaFormProps {
    initialTurma: Partial<Turma>;
    professorId: number;
    onSave: (turma: Turma) => void;
    onClose: () => void;
}

export const TurmaForm: React.FC<TurmaFormProps> = ({ initialTurma, professorId, onSave, onClose }) => {
    const [nomeTurma, setNomeTurma] = useState(initialTurma.nomeTurma || '');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const isEdit = useMemo(() => initialTurma.id !== undefined, [initialTurma.id]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setLoading(true);

        const url = isEdit ? `${API_BASE_URL}/turmas/${initialTurma.id}` : `${API_BASE_URL}/turmas`;
        const method = isEdit ? 'PUT' : 'POST';
        const data = { nomeTurma, professorId };

        try {
            const response = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });

            if (!response.ok) {
                throw new Error(`Erro ao ${isEdit ? 'atualizar' : 'criar'} turma.`);
            }

            const savedTurma: Turma = await response.json();
            onSave(savedTurma);
            onClose();

        } catch (err) {
            setError((err as Error).message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="form-group-spacing">
            <div className="form-group">
                <label htmlFor="nomeTurma" className="form-label">Nome da Turma</label>
                <input
                    id="nomeTurma"
                    type="text"
                    value={nomeTurma}
                    onChange={(e) => setNomeTurma(e.target.value)}
                    required
                    className="form-input"
                />
            </div>
            {error && <p className="text-error">{error}</p>}
            <div className="form-actions">
                <Button type="button" variant="secondary" onClick={onClose} disabled={loading}>
                    Cancelar
                </Button>
                <Button type="submit" variant="success" icon={<Save size={18} />} disabled={loading}>
                    {loading ? 'Salvando...' : (isEdit ? 'Salvar Alterações' : 'Criar Turma')}
                </Button>
            </div>
        </form>
    );
};