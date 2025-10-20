const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const read = async (req, res) => {
    try {
        const atividades = await prisma.atividade.findMany();
        res.json(atividades);
    } catch (error) {
        res.status(500).json({ error: 'Erro ao buscar atividades' });
    }
}

const create = async (req, res) => {
    try {
        const atividade = await prisma.atividade.create({ 
            data: req.body
        });
        res.status(201).json(atividade);
    } catch (error) {
        console.error("Erro ao criar atividade:", error);
        res.status(500).json({ error: 'Erro ao criar atividade' });
    }
}

const update = async (req, res) => {
    const { id } = req.params;
    try {
        const atividade = await prisma.atividade.update({ 
            where: { id: Number(id) },
            data: req.body
        });
        res.status(202).json(atividade);
    } catch (error) {
        res.status(500).json({ error: 'Erro ao atualizar atividade' });
    }
}

const del = async (req, res) => {
    const { id } = req.params;
    try {
        await prisma.atividade.delete({ 
            where: { id: Number(id) }
        });
        res.status(204).end();
    } catch (error) {
        res.status(500).json({ error: 'Erro ao deletar atividade' });
    }
}

module.exports = {
    read,
    create,
    update,
    del
};