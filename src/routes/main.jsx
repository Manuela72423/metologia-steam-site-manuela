import styled from 'styled-components';

const Main = styled.div`
    display: grid;
    align-items: center;
    justify-content: center;

    min-height: 100vh;
    width: 100vw;

    background: linear-gradient(
        135deg,
        #04000a 0%,
        #18023b 50%,
        #4f28ac 100%
    );
    color: black;


`;

const Painel = styled.div`
    display: grid;
    grid-template-columns: repeat(3, 150px);
    gap: 20px;
`;

const Botao = styled.div`
    background-color: purple;
    color: white;

    height: 40px;
    width: 150px;

    border-radius: 10px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);

    display: flex;
    justify-content: center;
    align-items: center;

    cursor: pointer;

    p {
        margin: 0;
        font-weight: bold;
    }
`;
const Titulo = styled.div`
    color: white;
`;
const Divisor = styled.div`
    border-top: 1px solid white;
    height: 10px;
`;
export default function Home() {
    return (
        <Main>

            <Titulo>
                <p>Temas Trabalhados nos Minicursos</p>
                <Divisor></Divisor>
                <h1>Conteudos</h1>
            </Titulo>
            <Painel>
                <Botao>
                    <p>CIÊNCIA</p>
                </Botao>

                <Botao>
                    <p>TECNOLOGIA</p>
                </Botao>

                <Botao>
                    <p>MATEMÁTICA</p>
                </Botao>

                <Botao>
                    <p>ENGENHARIA</p>
                </Botao>

                <Botao>
                    <p>ARTE</p>
                </Botao>
            </Painel>
        </Main>
    );
}