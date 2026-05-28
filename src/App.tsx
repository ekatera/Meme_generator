import { useState } from 'react'
import './App.css'
import Show from './components/show/Show';
import Home from './components/home/Home';
import Edit from './components/edit/Edit';

export type Page = 'home' | 'show' | 'edit';

const App = () => {
  const [page, setPage] = useState<Page>('home');
  const [meme, setMeme] = useState< string | null >(null);
  const [memeNum, setMemeNum] = useState(0);
  const [fontSize, setFontSize] = useState<Array<number>>([]);

  return (
    <div className="App">
      {page === "home" && <Home  setPage = { setPage } />}
      {page === "show" && <Show  setPage = { setPage } setMeme = { setMeme }/>}
      {page === "edit" && 
      <Edit  
        setPage = { setPage } 
        setMemeNum = { setMemeNum } 
        memeNum = { memeNum } 
        meme = { meme }  
        fontSize = { fontSize }
        setFontSize = { setFontSize }
        />}
    </div> 
  )

  }

export default App;