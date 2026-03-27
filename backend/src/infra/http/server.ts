import app from './app';

const PORT = process.env.PORT ?? 3001;

app.listen(PORT, () => {
  console.info(`Servidor rodando na porta ${PORT}`);
});
