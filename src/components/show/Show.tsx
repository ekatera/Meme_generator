import styles from './Show.module.css';
import type { Page } from "../../App";


type ShowProps = {
  setPage: (page: Page) => void;
  setMeme: (meme: string) => void;
};

const Show = ( { setPage, setMeme }: ShowProps ) => {
  const imgs = Array.from({ length: 10 }, (_, i) => i + 1);

  return (
    <div className={styles.show}>   
        <h1>Show pictures</h1>
        {
          imgs.map( img => 
          <img 
          key={img} src={`/${img}.jpg`} alt={`Meme ${img}`} 
          onClick = { () => {setPage( 'edit' ); setMeme ( img.toString() );}}
          /> )
        }
    </div>
  )
}

export default Show;