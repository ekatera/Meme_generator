import styles from './Edit.module.css';
import type { Page } from "../../App";
import Save from '../save/Save';
import { Rnd } from 'react-rnd';

type EditProps = {
  setPage: (page: Page) => void;
  setMemeNum: (num: number) => void;
  memeNum: number;
  meme: string | null;
  fontSize: Array<number>;
  setFontSize: (fontSize: Array<number>) => void;
};

let currentFontSizeIndex = -1;

const saveSelectedTextIdx = (index: number) => {
  currentFontSizeIndex = index;
};

const Edit = ( { setPage, setMemeNum, memeNum, meme, fontSize, setFontSize }: EditProps ) => {
  return (
    <div className={styles.edit}>   
        <h1>Welcome to Meme generator</h1>
        <div className={styles.editContainer}>
            <div className = {styles.memeContainer}>
                  { meme && <img src = { `/${meme}.jpg` } alt={ `Meme ${meme}` } />}
                  {
                    Array.from({ length: memeNum }, ( _, index ) => (
                      <Rnd className={ styles.rnd } key={ index }
                        style={{ background: 'transparent' }}
                        default={{ x: 35, y: index * 50, width: 200, height: 30 }}
                        bounds = "parent"
                        >
                        <input type="text" placeholder={`Text ${index + 1}`} style= {{ fontSize: `${fontSize[index]}px` }} 
                        onClick={(  ) => 
                            {
                              saveSelectedTextIdx(index);
                              console.log( 'current font size index: ', currentFontSizeIndex );
                            }
                        } />
                      </Rnd>              
                    ))
                  }
            </div>
                  <div className={styles.buttonsContainer}>
                        <button onClick= { (  ) =>
                        {
                          setMemeNum( memeNum + 1 );
                          currentFontSizeIndex = memeNum;
                          console.log( 'current font size index: ', currentFontSizeIndex );
                        }}>
                        Add meme</button>
                        {/* increase font size */}
                        <button onClick = { () => {
                          if ( currentFontSizeIndex > -1 ) {
                            const newFontSize = [...fontSize ];
                            if ( !newFontSize[currentFontSizeIndex] ) {
                              newFontSize[currentFontSizeIndex] = 16;
                            }
                            newFontSize[currentFontSizeIndex] +=  1;
                            console.log( newFontSize );
                            setFontSize(newFontSize);
                          }
                        } }>Bigger</button>
                        {/* decrease font size */}
                        <button onClick = { () => {
                          if ( currentFontSizeIndex > -1 ) {
                            const newFontSize = [...fontSize ];
                            if ( !newFontSize[currentFontSizeIndex] ) {
                              newFontSize[currentFontSizeIndex] = 16;
                            }
                            newFontSize[currentFontSizeIndex] -=  1;
                            console.log( newFontSize );
                            setFontSize(newFontSize);
                          }
                        } }>Smaller</button>
                        <Save targetClass = { styles.memeContainer } />
                  </div>
        </div>

        <button onClick= { () =>
          {
            setPage( 'show' );
            setMemeNum(0);
          }}>
          Add Meme</button>
    </div>
  )
}

export default Edit;