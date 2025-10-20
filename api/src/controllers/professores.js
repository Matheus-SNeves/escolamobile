const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const login = async (req, res) => {
    const { email, senha } = req.body;

    try {
        const professor = await prisma.professor.findFirst({
            where: {
                email: email,
                senha: senha
            }
        });

        if (!professor) {
            return res.status(401).json({ message: 'Email ou senha incorreto!' });
        } else {
            res.status(200).json({ id: professor.id, nome: professor.nome, message: 'Login realizado com sucesso!' });
        }
    } catch (err) {
        console.error('Erro no login:', err);
        res.status(500).json({ message: 'Erro interno do servidor' });
    }
};

const read = async (req, res) => {
    try {
        const professores = await prisma.professor.findMany();
        res.json(professores);
    } catch (error) {
        res.status(500).json({ error: 'Erro ao buscar professores' });
    }
}

const create = async (req, res) => {
    try {
        const professor = await prisma.professor.create({ 
            data: req.body
        });
        res.status(201).json(professor);
    } catch (error) {
        console.error("Erro ao criar professor:", error);
        res.status(500).json({ error: 'Erro ao criar professor' });
    }
}

const update = async (req, res) => {
    const { id } = req.params;
    try {
        const professor = await prisma.professor.update({ 
            where: { id: Number(id) },
            data: req.body
        });
        res.status(202).json(professor);
    } catch (error) {
        res.status(500).json({ error: 'Erro ao atualizar professor' });
    }
}

const del = async (req, res) => {
    const { id } = req.params;
    try {
        await prisma.professor.delete({ 
            where: { id: Number(id) }
        });
        res.status(204).end();
    } catch (error) {
        res.status(500).json({ error: 'Erro ao deletar professor' });
    }
}

module.exports = {
    login,
    read,
    create,
    update,
    del
}