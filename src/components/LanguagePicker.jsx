import { useState } from "react"

const languages = {
    typescript: ".ts",
    javascript: '.js',
    css: ".css",
    html: ".html",
    json: ".json",
    text: ".txt",
    go: ".go",
    rust: ".rs",
    c: ".c",
    elixir: ".ex",
    csharp: ".cs",
    java: ".java",
    kotlin: ".kt"
}

export default function LanguagePicker({
    children,
    onSelect
}) {
    const [open, setOpen] = useState(false)
    return (
        <div className="flex flex-col relative">
            <button 
                className='bg-slate-500 text-white py-1 px-2 hover:bg-slate-700'
                onClick={() => setOpen(!open)}
            >
                Language
            </button>

            { open && (
                <div className="absolute top-full flex flex-col z-10">
                    {Object.keys(languages).map(lang => {
                        return <div 
                            className='bg-slate-500 hover:bg-slate-700'
                            onClick={() => {
                                setOpen(false)
                                onSelect(lang, languages[lang])
                            }}
                            >
                            {lang}
                        </div>
                    })}
                </div>
            )}
        </div>
    )
}