import React, { useState, useMemo } from 'react';
import { Save } from 'lucide-react';
import { Button } from '../shared/components';
import { Atividade, API_BASE_URL } from '../shared/types';

interface AtividadeFormProps {
    initialAtividade: Partial<Atividade>;
    turmaId: number;
    onSave: (atividade: Atividade) => void;
    onClose: () => void;
}

export const AtividadeForm: React.FC<AtividadeFormProps> = ({ initialAtividade, turmaId, onSave, onClose }) => {
    const [descricao, setDescricao] = useState(initialAtividade.descricao || '');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const isEdit = useMemo(() => initialAtividade.id !== undefined, [initialAtividade.id]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setLoading(true);

        const url = isEdit ? `${API_BASE_URL}/atividades/${initialAtividade.id}` : `${API_BASE_URL}/atividades`;
        const method = isEdit ? 'PUT' : 'POST';
        const data = { descricao, turmaId };

        try {
            const response = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });

            if (!response.ok) {
                throw new Error(`Erro ao ${isEdit ? 'atualizar' : 'criar'} atividade.`);
            }

            const savedAtividade: Atividade = await response.json();
            onSave(savedAtividade);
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
                <label htmlFor="descricao" className="form-label">Descrição da Atividade</label>
                <textarea
                    id="descricao"
                    value={descricao}
                    onChange={(e) => setDescricao(e.target.value)}
                    required
                    rows={4}
                    className="form-textarea"
                />
            </div>
            {error && <p className="text-error">{error}</p>}
            <div className="form-actions">
                <Button type="button" variant="secondary" onClick={onClose} disabled={loading}>
                    Cancelar
                </Button>
                <Button type="submit" variant="success" icon={<Save size={18} />} disabled={loading}>
                    {loading ? 'Salvando...' : (isEdit ? 'Salvar Alterações' : 'Criar Atividade')}
                </Button>
            </div>
        </form>
    );
};