import './App.css'
import Form from './components/Form'
import Header from './components/Header'
import List from './components/List'

function App() {
  

  return (
    <div className="box-border px-52 py-8 m-0">
      <div className='border-2 border-black p-4 box-border bg-slate-100'>
      <Header/>
      <Form/>
      <List/>
      </div>
    </div>
  )
}

export default App
