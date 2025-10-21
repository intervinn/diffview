import { useRef } from 'react'
import { Editor } from '@monaco-editor/react'
import { DiffEditor } from '@monaco-editor/react'
import { createPatch } from 'diff'
import { useState } from 'react'
import { v4 as uuidv4 } from 'uuid'
import LanguagePicker from './components/LanguagePicker'

function App() {
  const oldRef = useRef(null)
  const newRef = useRef(null)
  
  const [oldText, setOldText] = useState("")
  const [newText, setNewText] = useState("")

  const [filename, setFilename] = useState(uuidv4())
  const [fileExt, setFileExt] = useState("")
  const [lang, setLang] = useState("text")
  
  function updateDiff() {
    const [oldEditor, oldMonaco] = oldRef.current
    const [newEditor, newMonaco] = newRef.current
    
    setOldText(oldEditor.getValue())
    setNewText(newEditor.getValue())
  }

  function downloadDiff() {
    const blob = new Blob(
      [createPatch(`${filename}${fileExt}`, oldText, newText, "Old Version", "New Version")],
      {
        type: 'application/x-patch'
      }
    )
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${filename.split(".")[0]}.diff`
    document.body.appendChild(a)
    a.click()

    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <div className='bg-zinc-900 min-h-screen flex flex-col justify-center items-center font-mono text-[13px]'>
      <div className='flex flex-row my-3'>
        <div className='mr-12 flex flex-row'>
          <div className='bg-slate-500 text-white py-1 px-2'>
            Filename
          </div>
          <input 
            type='text' 
            className='py-1 px-2 border-white border text-white' 
            value={filename} 
            onChange={e => setFilename(e.target.value)}
            />
        </div>

        <div className='flex flex-row'>
          <LanguagePicker
            onSelect={(lang, ext) => {
              setFileExt(ext)
              setLang(lang)
            }}
          />
          <span className='text-white border-white border py-1 px-2'>{lang}</span>
        </div>
      </div>

      <div className='flex flex-col items-center justify-center'>
        <div className='flex sm:flex-row flex-col'>
          <div className='flex flex-col border-2'>
            <div className='bg-zinc-500'>
              Old Content
            </div>
            <Editor 
            className=''
            height='40vh'
            width='40vw'
            theme='vs-dark'
            language={lang}
            onMount={(editor, monaco) => oldRef.current = [editor, monaco]}
            onChange={() => updateDiff()}
            />
          </div>
          <div className='mx-2'></div>
          <div className='flex flex-col border-2'>
            <div className='bg-zinc-500'>
              New Content
            </div>
            <Editor 
            className=''
            height='40vh'
            width='40vw'
            theme='vs-dark'
            language={lang}
            onMount={(editor, monaco) => newRef.current = [editor, monaco]}
            onChange={() => updateDiff()}
            />
          </div>
        </div>

        <div className='flex flex-col items-center justify-center'>
          <div className='border-2'>
            <div className='bg-zinc-500 w-full'>
                Result
            </div>
            <DiffEditor
            original={oldText}
            modified={newText}
            className=''
            width='40vw'
            height='40vh'
            theme='vs-dark'
            options={{readOnly: true}}
            language={lang}
            />
          </div>

          <div className='flex flex-row mt-3'>
            <button 
            className='py-1 px-2 bg-slate-500 text-white hover:bg-slate-700 mx-2'
            onClick={() => downloadDiff()}
            >
              Download Patch
            </button>

            <button 
            className='py-1 px-2 bg-slate-500 text-white hover:bg-slate-700 mx-2'
            onClick={() => {
              const [oldEditor, oldMonaco] = oldRef.current
              const [newEditor, newMonaco] = newRef.current
              oldEditor.setValue("")
              newEditor.setValue("")
              setFilename(uuidv4())
            }}
            >
              Clear All
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
