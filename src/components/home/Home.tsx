import type { Page } from "../../App";

type HomeProps = {
  setPage: (page: Page) => void;
};

const Home = ( { setPage }: HomeProps ) => {
  return (
    <div>   
        <h1>Welcome to Meme generator</h1>
        <button onClick={ () => setPage( 'show' ) }>Show pictures</button>
    </div>
  )
}

export default Home;