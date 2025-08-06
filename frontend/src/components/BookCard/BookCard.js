import React from "react";
import styled, { createGlobalStyle } from "styled-components";
 
const GlobalStyle = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@400..700&family=Special+Elite&display=swap');
`; // <--- A crase de fechamento estava faltando aqui


const Card = styled.div`
  align-items: flex-start;
  background-color: #FFF8F0;
  box-shadow: 0px 4px 8px rgba(93, 58, 0, 0.2);
  border-radius: 50px;
  display: flex;
  max-width: 600px;
  padding: 20px;
  justify-content: space-between;
  width: 100%;
  gap: 20px;
  margin: 1rem auto;
  font-family: 'Quicksand', sans-serif;
`;

const ImgLivro = styled.img`
  width: 150px;
  border-radius: 6px;
  object-fit: cover;
`;

const Conteudo = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
`;

const Titulo = styled.h2`
  color: #5D3A00;
  font-size: 24px;
  margin: 0 0 8px 0;
  font-family: "Lexend", sans-serif;
`;

const Subtitulo = styled.h4`
  color: #A0D6D1;
  font-weight: bold;
  margin: 8px 0;
`;

const Texto = styled.p`
  color: #5D3A00;
  max-width: 100%;
  margin: 4px 0;
`;

const BotaoRemover = styled.button`
  background-color: #F4C2C2;
  color: #5D3A00;
  padding: 10px 0;
  font-size: 16px;
  border: none;
  font-weight: bold;
  width: 150px;
  border-radius: 6px;
  margin-top: auto;
  cursor: pointer;
  font-family: 'Special Elite', cursive;

  &:active {
    background-color: #A0D6D1;
  }
`;

const BotaoEditar = styled(BotaoRemover)`
  margin-top: 10px;
`;

export default function BookCard({ livro, onDelete, onEdit }) {
  return (
    <Card>
      <ImgLivro src={livro.capaUrl} alt={`Capa do livro ${livro.nome}`} />
      <Conteudo>
        <Titulo>{livro.nome}</Titulo>

        <Subtitulo>Formato</Subtitulo>
        <Texto>{livro.formato}</Texto>

        <Subtitulo>Período</Subtitulo>
        <Texto>{livro.dataInicio} até {livro.dataTermino}</Texto>

        <Subtitulo>Classificação</Subtitulo>
        <Texto>{livro.classificacao} ⭐</Texto>

        <Subtitulo>Sinopse</Subtitulo>
        <Texto>{livro.sinopse}</Texto>

        <Subtitulo>Opinião</Subtitulo>
        <Texto>{livro.opiniao}</Texto>

        <Subtitulo>Personagens Principais</Subtitulo>
        <Texto>{livro.personagens}</Texto>

        <Subtitulo>Frase Favorita</Subtitulo>
        <Texto>“{livro.fraseFavorita}”</Texto>

        <BotaoRemover onClick={() => onDelete(livro.id)}>Remover</BotaoRemover>
        <BotaoEditar onClick={() => onEdit(livro)}>Editar</BotaoEditar>
      </Conteudo>
    </Card>
  );
}
